import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { GuideData, GuideText } from '../types';
import { guideTextOf, isBuiltInLang } from '../types';
import type { GuideLabels } from '../i18n';
import { GUIDE_LABELS, getLabels } from '../i18n';
import type { RuleText } from '../data/rules';
import { ruleById, ruleSource } from '../data/rules';
import { langEnglishName, langName } from '../i18n/catalog';

/** UI 라벨 고정본이 바뀌면 캐시도 새로 만든다 */
const UI_VERSION = '2026-12-10.1';
const CACHE_PREFIX = 'stayguide:tr:v3:';
const CACHE_MAX = 48;
/** 키 미설정을 확인한 시각 — 이 동안은 자동 요청을 멈춰 게스트 화면이 조용하게 유지된다 */
const OFF_KEY = 'stayguide:tr:off';
const OFF_TTL = 5 * 60 * 1000;

export type TranslateStatus =
  | 'built-in' // 내장 번역만으로 충분 (샘플·한국어 등)
  | 'idle' // 아직 요청 전
  | 'loading'
  | 'ok'
  | 'unconfigured' // 서버에 GEMINI_API_KEY 없음
  | 'error';

interface Entry {
  guide?: GuideText;
  ui?: Partial<GuideLabels>;
  rules?: Record<string, RuleText>;
  at: number;
}

export interface Localization {
  labels: GuideLabels;
  ruleTexts: Record<string, RuleText>;
  /** 번역된 호스트 글 (없으면 원문 사용) */
  text: GuideText | null;
  status: TranslateStatus;
  /** 지금 보이는 글에 AI 번역이 적용됐는지 */
  aiUsed: boolean;
  /** 사용자가 누르면 즉시 번역 */
  request: () => void;
}

/* ── 해시·캐시 ───────────────────────────────────────────────────────────── */
function fnv1a(input: string): string {
  let hash = 0x811c9dc5;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0).toString(16);
}

export const guideTextSignature = (text: GuideText): string =>
  fnv1a(
    JSON.stringify([
      text.name,
      text.tagline,
      text.city,
      text.address,
      text.customRules,
      text.transport,
      text.food,
      text.nearby,
      text.hostNote,
    ]),
  );

const cacheKey = (lang: string, signature: string, forUi: boolean) =>
  `${CACHE_PREFIX}${UI_VERSION}:${lang}:${forUi ? 'ui' : 'txt'}:${signature}`;

function translationOff(): boolean {
  if (typeof localStorage === 'undefined') return false;
  try {
    const at = Number(localStorage.getItem(OFF_KEY) ?? 0);
    return Number.isFinite(at) && at > 0 && Date.now() - at < OFF_TTL;
  } catch {
    return false;
  }
}

function markTranslationOff(off: boolean) {
  if (typeof localStorage === 'undefined') return;
  try {
    if (off) localStorage.setItem(OFF_KEY, String(Date.now()));
    else localStorage.removeItem(OFF_KEY);
  } catch {
    // ignore
  }
}

function readEntry(lang: string, signature: string): Entry | null {
  if (typeof localStorage === 'undefined') return null;
  const merged: Entry | null = { at: 0 };
  let found = false;
  for (const forUi of [false, true]) {
    try {
      const raw = localStorage.getItem(cacheKey(lang, signature, forUi));
      if (!raw) continue;
      const parsed = JSON.parse(raw) as Entry;
      merged.guide = merged.guide ?? parsed.guide;
      merged.ui = merged.ui ?? parsed.ui;
      merged.rules = merged.rules ?? parsed.rules;
      merged.at = Math.max(merged.at, parsed.at ?? 0);
      found = true;
    } catch {
      // ignore broken cache rows
    }
  }
  return found ? merged : null;
}

function writeEntry(lang: string, signature: string, entry: Entry, forUi: boolean) {
  if (typeof localStorage === 'undefined') return;
  try {
    const rows: string[] = [];
    for (let i = 0; i < localStorage.length; i += 1) {
      const key = localStorage.key(i);
      if (key?.startsWith(CACHE_PREFIX)) rows.push(key);
    }
    if (rows.length > CACHE_MAX) {
      rows
        .map((key) => {
          try {
            return { key, at: (JSON.parse(localStorage.getItem(key) ?? '{}') as Entry).at ?? 0 };
          } catch {
            return { key, at: 0 };
          }
        })
        .sort((a, b) => a.at - b.at)
        .slice(0, Math.max(0, rows.length - CACHE_MAX + 1))
        .forEach(({ key }) => localStorage.removeItem(key));
    }
    const body = forUi
      ? { ui: entry.ui, rules: entry.rules, at: entry.at }
      : { guide: entry.guide, at: entry.at };
    localStorage.setItem(cacheKey(lang, signature, forUi), JSON.stringify(body));
  } catch {
    // quota/private mode — 번역은 이번 화면에서만 쓰인다
  }
}

/* ── API 호출 ───────────────────────────────────────────────────────────── */
interface TranslateResponse {
  ok: boolean;
  code?: string;
  guide?: GuideText;
  ui?: Partial<GuideLabels>;
  rules?: { id: string; title: string; desc: string }[];
}

const inflight = new Map<string, Promise<TranslateResponse>>();

async function postTranslate(body: unknown): Promise<TranslateResponse> {
  const key = fnv1a(JSON.stringify(body));
  const running = inflight.get(key);
  if (running) return running;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 20000);
  const task = (async (): Promise<TranslateResponse> => {
    try {
      const res = await fetch('/api/translate', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(body),
        signal: controller.signal,
      });
      const data = (await res.json()) as TranslateResponse;
      if (!res.ok) return { ok: false, code: data.code ?? `http_${res.status}` };
      return data;
    } catch {
      return { ok: false, code: 'network_error' };
    } finally {
      clearTimeout(timer);
      inflight.delete(key);
    }
  })();
  inflight.set(key, task);
  return task;
}

const labelsToObject = (labels: GuideLabels): Record<string, string> => ({ ...labels });

function labelsFromObject(obj: Partial<GuideLabels> | undefined, fallback: GuideLabels): GuideLabels {
  if (!obj) return fallback;
  const next = { ...fallback };
  for (const key of Object.keys(fallback) as (keyof GuideLabels)[]) {
    const value = obj[key];
    if (typeof value === 'string' && value.trim()) next[key] = value;
  }
  return next;
}

/* ── 훅 ─────────────────────────────────────────────────────────────────── */
export function useLocalization(
  data: GuideData,
  lang: string,
  options: { auto?: boolean; localizedSource?: boolean } = {},
): Localization {
  const { auto = true, localizedSource = false } = options;
  const builtIn = isBuiltInLang(lang);
  const source = useMemo(() => guideTextOf(data), [data]);
  const signature = useMemo(() => guideTextSignature(source), [source]);
  const hasText = useMemo(
    () =>
      Boolean(
        source.name ||
          source.tagline ||
          source.city ||
          source.address ||
          source.hostNote ||
          source.customRules.length ||
          source.transport.length ||
          source.food.length ||
          source.nearby.length,
      ),
    [source],
  );

  const [entry, setEntry] = useState<Entry | null>(() => readEntry(lang, signature));
  const [status, setStatus] = useState<TranslateStatus>(() => {
    if (localizedSource) return 'built-in';
    if (!hasText) return 'idle';
    return readEntry(lang, signature)?.guide ? 'ok' : 'idle';
  });
  const lastAttempt = useRef('');

  // 언어나 가이드 내용이 바뀌면 그 조합의 캐시를 다시 읽는다
  useEffect(() => {
    const cached = readEntry(lang, signature);
    setEntry(cached);
    if (localizedSource || !hasText) {
      setStatus(localizedSource ? 'built-in' : 'idle');
    } else {
      setStatus(cached?.guide ? 'ok' : 'idle');
    }
  }, [lang, signature, hasText, localizedSource]);

  const run = useCallback(
    async (force: boolean) => {
      if (localizedSource || !hasText) return;
      const cached = readEntry(lang, signature);
      if (!force && cached?.guide) {
        setEntry(cached);
        setStatus('ok');
        return;
      }
      const attemptKey = `${lang}:${signature}`;
      if (lastAttempt.current === attemptKey && !force) return;
      lastAttempt.current = attemptKey;

      setStatus('loading');
      const body = {
        target: lang,
        targetName: isBuiltInLang(lang) ? langEnglishName(lang) : `${langName(lang)} (${langEnglishName(lang)})`,
        ...(builtIn ? {} : { ui: labelsToObject(GUIDE_LABELS.en), rules: ruleSource() }),
        guide: source,
      };
      const res = await postTranslate(body);
      if (!res.ok) {
        if (res.code === 'translation_not_configured') {
          markTranslationOff(true);
          setStatus('unconfigured');
        } else {
          setStatus('error');
        }
        return;
      }
      markTranslationOff(false);
      const at = Date.now();
      const next: Entry = {
        guide: res.guide ?? undefined,
        ui: res.ui,
        rules: res.rules
          ? Object.fromEntries(res.rules.map((r) => [r.id, { title: r.title, desc: r.desc }]))
          : undefined,
        at,
      };
      writeEntry(lang, signature, next, false);
      if (next.ui || next.rules) writeEntry(lang, signature, next, true);
      setEntry(next);
      setStatus('ok');
    },
    [builtIn, hasText, lang, localizedSource, signature, source],
  );

  useEffect(() => {
    // 내장 언어는 라벨·룰이 이미 있고, 호스트 글이 있을 때만 AI 번역을 시도한다
    if (!auto || localizedSource || !hasText) return;
    if (readEntry(lang, signature)?.guide) return;
    if (translationOff()) {
      setStatus('unconfigured');
      return;
    }
    void run(false);
  }, [auto, localizedSource, hasText, lang, signature, run]);

  const labels = useMemo(() => {
    const base = getLabels(lang);
    return entry?.ui && !builtIn ? labelsFromObject(entry.ui, base) : base;
  }, [builtIn, entry, lang]);

  const ruleTexts = useMemo(() => {
    const map: Record<string, RuleText> = {};
    for (const rule of ruleSource()) {
      map[rule.id] = isBuiltInLang(lang)
        ? (ruleById(rule.id)?.text[lang] ?? { title: rule.title, desc: rule.desc })
        : (entry?.rules?.[rule.id] ?? { title: rule.title, desc: rule.desc });
    }
    return map;
  }, [entry, lang]);

  const request = useCallback(() => {
    void run(true);
  }, [run]);

  return {
    labels,
    ruleTexts,
    text: entry?.guide ?? null,
    status,
    aiUsed: Boolean(entry?.guide) && !localizedSource,
    request,
  };
}

/** 샘플·정적 문서처럼 라벨만 필요한 곳 */
export function useLabels(lang: string): GuideLabels {
  return useMemo(() => getLabels(lang), [lang]);
}
