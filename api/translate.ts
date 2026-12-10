/**
 * POST /api/translate — 호스트가 자유롭게 쓴 글과 (필요하면) UI 라벨을
 * 게스트가 고른 언어로 번역한다. Vercel Serverless Function (Node.js).
 *
 * 요청 (JSON)
 *   { target: 'pl', targetName?: 'Polski',
 *     ui?:    { [key: string]: string },       // 영어 기준 UI 라벨 → 같은 키로 번역
 *     rules?: { id, title, desc }[],           // 표준 하우스 룰 (영어 원문)
 *     guide?: { name, tagline, city, address, customRules[], transport[], food[], nearby[], hostNote } }
 * 응답 200 { ok: true, target, ui?, rules?, guide?, model }
 * 오류 4xx/5xx { ok: false, code, message }
 *   - 403 origin_not_allowed / 405 method_not_allowed / 400 invalid_request, text_too_long
 *   - 429 rate_limited / upstream_rate_limited
 *   - 503 translation_not_configured (GEMINI_API_KEY 없음 — 프론트는 원문+내장 번역 유지)
 *   - 502 upstream_error / bad_model_output
 *
 * GET /api/translate → { ok: true, configured, model, maxChars } (키 상태 확인용, 비용 0)
 */

/* ── 최소 타입 (Vercel이 넘기는 Node req/res와 구조적으로 호환) ───────────── */
/* Vercel이 넘기는 Node req/res와 구조적으로 호환되는 최소 타입 */
declare const process: { env: Record<string, string | undefined> };

interface ApiRequest {
  method?: string;
  headers: Record<string, string | string[] | undefined>;
  body?: unknown;
}
interface ApiResponse {
  status(code: number): ApiResponse;
  setHeader(name: string, value: string): void;
  json(body: unknown): void;
  end(): void;
}

const MAX_CHARS = 4000;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 24;
const PRIMARY_MODEL = process.env.GEMINI_MODEL?.trim() || 'gemini-3.5-flash-lite';
const FALLBACK_MODEL = 'gemini-3.6-flash';

const ALLOWED_HOSTS = ['stayguide-amber.vercel.app'];

/* ── 남용 방지: IP별 간단한 인메모리 레이트 리밋 ─────────────────────────── */
const hits = new Map<string, { count: number; resetAt: number }>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const row = hits.get(ip);
  if (!row || row.resetAt <= now) {
    hits.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    if (hits.size > 5000) hits.clear();
    return false;
  }
  row.count += 1;
  return row.count > RATE_MAX;
}

/* ── 출처 확인: 자사 도메인·미리보기·로컬만 ──────────────────────────────── */
function hostOf(value: string | string[] | undefined): string | null {
  const raw = Array.isArray(value) ? value[0] : value;
  if (!raw) return null;
  try {
    if (raw.startsWith('http://') || raw.startsWith('https://')) return new URL(raw).hostname.toLowerCase();
    return raw.split(':')[0].toLowerCase();
  } catch {
    return null;
  }
}

function originAllowed(req: ApiRequest): boolean {
  const origin = hostOf(req.headers.origin);
  const referer = hostOf(req.headers.referer);
  const check = (host: string | null): boolean => {
    if (!host) return false;
    if (ALLOWED_HOSTS.includes(host)) return true;
    if (/^stayguide-[a-z0-9-]+\.vercel\.app$/.test(host)) return true;
    if (host === 'localhost' || host === '127.0.0.1' || host === '[::1]') return true;
    return false;
  };
  return check(origin) || check(referer);
}

function clientIp(req: ApiRequest): string {
  const fwd = req.headers['x-forwarded-for'];
  const raw = Array.isArray(fwd) ? fwd[0] : fwd;
  return (raw ? raw.split(',')[0] : 'unknown').trim() || 'unknown';
}

/* ── 입력 정리 ───────────────────────────────────────────────────────────── */
const isString = (v: unknown): v is string => typeof v === 'string';
const clamp = (v: string, max: number) => v.slice(0, max);

interface GuideTextPayload {
  name?: string;
  tagline?: string;
  city?: string;
  address?: string;
  customRules?: string[];
  transport?: string[];
  food?: string[];
  nearby?: string[];
  hostNote?: string;
}

interface RulePayload {
  id: string;
  title: string;
  desc: string;
}

interface Payload {
  target: string;
  targetName: string;
  ui?: Record<string, string>;
  rules?: RulePayload[];
  guide?: GuideTextPayload;
  chars: number;
}

function readPayload(body: unknown): { payload?: Payload; error?: string } {
  let raw: Record<string, unknown>;
  try {
    raw = typeof body === 'string' ? (JSON.parse(body) as Record<string, unknown>) : ((body ?? {}) as Record<string, unknown>);
  } catch {
    return { error: 'invalid_request' };
  }

  const target = isString(raw.target) ? raw.target.trim().slice(0, 24) : '';
  if (!target) return { error: 'invalid_request' };

  const payload: Payload = {
    target,
    targetName: isString(raw.targetName) ? clamp(raw.targetName.trim(), 40) : target,
    chars: 0,
  };
  /** 자르기 전 원문 길이의 합 — 4,000자를 넘으면 요청을 거절한다 */
  let rawChars = 0;

  if (raw.ui && typeof raw.ui === 'object') {
    const ui: Record<string, string> = {};
    for (const [key, value] of Object.entries(raw.ui as Record<string, unknown>)) {
      if (!isString(value) || !value.trim()) continue;
      const k = key.slice(0, 40);
      ui[k] = clamp(value, 300);
      payload.chars += ui[k].length;
      rawChars += value.length;
    }
    if (Object.keys(ui).length) payload.ui = ui;
  }

  if (Array.isArray(raw.rules)) {
    const rules: RulePayload[] = [];
    for (const item of raw.rules.slice(0, 15)) {
      if (!item || typeof item !== 'object') continue;
      const row = item as Record<string, unknown>;
      if (!isString(row.id)) continue;
      const title = isString(row.title) ? clamp(row.title, 200) : '';
      const desc = isString(row.desc) ? clamp(row.desc, 400) : '';
      if (!title && !desc) continue;
      rules.push({ id: row.id.slice(0, 40), title, desc });
      payload.chars += title.length + desc.length;
      rawChars += title.length + desc.length;
    }
    if (rules.length) payload.rules = rules;
  }

  if (raw.guide && typeof raw.guide === 'object') {
    const g = raw.guide as Record<string, unknown>;
    const guide: GuideTextPayload = {};
    const strFields: (keyof GuideTextPayload)[] = ['name', 'tagline', 'city', 'address', 'hostNote'];
    for (const field of strFields) {
      const value = g[field];
      if (!isString(value) || !value.trim()) continue;
      const text = clamp(value, 600);
      (guide[field] as string | undefined) = text;
      payload.chars += text.length;
      rawChars += value.length;
    }
    const listFields: (keyof GuideTextPayload)[] = ['customRules', 'transport', 'food', 'nearby'];
    for (const field of listFields) {
      const value = g[field];
      if (!Array.isArray(value)) continue;
      const list = value.filter(isString).slice(0, 15).map((s) => clamp(s.trim(), 400)).filter(Boolean);
      if (!list.length) continue;
      (guide[field] as string[] | undefined) = list;
      payload.chars += list.join('').length;
      rawChars += value.filter(isString).reduce((sum, s) => sum + s.length, 0);
    }
    if (Object.keys(guide).length) payload.guide = guide;
  }

  if (rawChars > MAX_CHARS) return { error: 'text_too_long' };
  if (!payload.ui && !payload.rules && !payload.guide) return { error: 'invalid_request' };
  return { payload };
}

/* ── Gemini 호출 ─────────────────────────────────────────────────────────── */
function buildPrompt(payload: Payload): string {
  const sections: string[] = [];
  if (payload.guide) sections.push('guide');
  if (payload.rules) sections.push('rules');
  if (payload.ui) sections.push('ui');

  return [
    `You are a professional localizer for a small guesthouse's digital guest guidebook in Seoul.`,
    `Translate the JSON below into ${payload.targetName} (language code: ${payload.target}).`,
    '',
    'Rules:',
    '- Return ONLY a JSON object. No markdown, no explanation, no code fences.',
    `- Use exactly these top-level keys, only for the sections present in the input: ${sections.join(', ')}.`,
    '- Keep every key, array length, array order and rule "id" unchanged. Translate only the human-readable text values.',
    '- Write natural, polite wording a guest would actually read on their phone. Keep it concise.',
    '- Keep numbers, times (16:00), prices, Wi-Fi names, email addresses and URLs exactly as they are.',
    '- Proper names (guesthouse name, station names, neighbourhoods, shops, palaces) stay recognizable: keep the Latin name when one exists, otherwise use the standard local transliteration.',
    '- If a sentence is already in the target language, leave it unchanged.',
    '- Never add new facts, warnings or sections.',
    '',
    'Input JSON:',
    JSON.stringify({ guide: payload.guide, rules: payload.rules, ui: payload.ui }),
  ].join('\n');
}

interface GeminiResult {
  ok: boolean;
  status: number;
  text?: string;
  model?: string;
  reason?: string;
}

async function callGemini(model: string, prompt: string, key: string): Promise<GeminiResult> {
  const generationConfig: Record<string, unknown> = {
    temperature: 0.2,
    topP: 0.9,
    maxOutputTokens: 4096,
    responseMimeType: 'application/json',
  };
  // 2.5 계열은 생각(thinking) 토큰을 끄고 번역문에 토큰을 모두 쓴다
  if (model.startsWith('gemini-2.5')) generationConfig.thinkingConfig = { thinkingBudget: 0 };

  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(key)}`,
    {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        generationConfig,
      }),
    },
  );

  if (!res.ok) {
    let reason = `http_${res.status}`;
    try {
      const body = (await res.json()) as { error?: { status?: string; message?: string } };
      if (body.error?.status) reason = body.error.status;
    } catch {
      /* keep the status code */
    }
    return { ok: false, status: res.status, reason, model };
  }

  const body = (await res.json()) as {
    candidates?: { content?: { parts?: { text?: string }[] }; finishReason?: string }[];
    promptFeedback?: { blockReason?: string };
  };
  const text = (body.candidates?.[0]?.content?.parts ?? [])
    .map((p) => p.text ?? '')
    .join('')
    .trim();
  if (!text) {
    return { ok: false, status: 502, reason: body.promptFeedback?.blockReason ?? 'empty_response', model };
  }
  return { ok: true, status: 200, text, model };
}

function parseJson(text: string): Record<string, unknown> | null {
  const cleaned = text.replace(/^```(?:json)?/i, '').replace(/```$/, '').trim();
  const start = cleaned.indexOf('{');
  const end = cleaned.lastIndexOf('}');
  if (start < 0 || end <= start) return null;
  try {
    const value = JSON.parse(cleaned.slice(start, end + 1)) as unknown;
    return value && typeof value === 'object' ? (value as Record<string, unknown>) : null;
  } catch {
    return null;
  }
}

/** 모델 출력에서 요청한 구조만 골라 원문 순서를 유지한다 */
function mergeOutput(payload: Payload, out: Record<string, unknown>) {
  const result: { ui?: Record<string, string>; rules?: RulePayload[]; guide?: GuideTextPayload } = {};

  if (payload.ui) {
    const source = out.ui && typeof out.ui === 'object' ? (out.ui as Record<string, unknown>) : {};
    const ui: Record<string, string> = {};
    for (const key of Object.keys(payload.ui)) {
      const value = source[key];
      if (isString(value) && value.trim()) ui[key] = clamp(value.trim(), 400);
    }
    if (Object.keys(ui).length) result.ui = ui;
  }

  if (payload.rules) {
    const source = Array.isArray(out.rules) ? (out.rules as unknown[]) : [];
    const byId = new Map<string, Record<string, unknown>>();
    for (const item of source) {
      if (item && typeof item === 'object') {
        const row = item as Record<string, unknown>;
        if (isString(row.id)) byId.set(row.id, row);
      }
    }
    const rules: RulePayload[] = [];
    for (const rule of payload.rules) {
      const row = byId.get(rule.id);
      const title = row && isString(row.title) && row.title.trim() ? clamp(row.title.trim(), 240) : rule.title;
      const desc = row && isString(row.desc) && row.desc.trim() ? clamp(row.desc.trim(), 480) : rule.desc;
      rules.push({ id: rule.id, title, desc });
    }
    result.rules = rules;
  }

  if (payload.guide) {
    const source = out.guide && typeof out.guide === 'object' ? (out.guide as Record<string, unknown>) : {};
    const guide: GuideTextPayload = {};
    for (const field of ['name', 'tagline', 'city', 'address', 'hostNote'] as const) {
      const original = payload.guide[field];
      if (!original) continue;
      const value = source[field];
      guide[field] = isString(value) && value.trim() ? clamp(value.trim(), 800) : original;
    }
    for (const field of ['customRules', 'transport', 'food', 'nearby'] as const) {
      const original = payload.guide[field];
      if (!original?.length) continue;
      const value = source[field];
      if (Array.isArray(value)) {
        const list = value.filter(isString).map((s) => clamp(s.trim(), 500));
        guide[field] = list.length === original.length ? list : original;
      } else {
        guide[field] = original;
      }
    }
    result.guide = guide;
  }

  return result;
}

/* ── 핸들러 ──────────────────────────────────────────────────────────────── */
export default async function handler(req: ApiRequest, res: ApiResponse) {
  const allowed = originAllowed(req);
  const originHeader = Array.isArray(req.headers.origin) ? req.headers.origin[0] : req.headers.origin;
  if (allowed && originHeader) {
    res.setHeader('access-control-allow-origin', originHeader);
    res.setHeader('vary', 'origin');
  }

  if (req.method === 'OPTIONS') {
    if (!allowed) {
      res.status(403).json({ ok: false, code: 'origin_not_allowed', message: 'This origin may not use the translation API.' });
      return;
    }
    res.setHeader('access-control-allow-methods', 'POST, GET, OPTIONS');
    res.setHeader('access-control-allow-headers', 'content-type');
    res.setHeader('access-control-max-age', '86400');
    res.status(204).end();
    return;
  }

  const key = process.env.GEMINI_API_KEY?.trim();

  if (req.method === 'GET') {
    res.setHeader('cache-control', 'no-store');
    res.status(200).json({
      ok: true,
      configured: Boolean(key),
      model: PRIMARY_MODEL,
      maxChars: MAX_CHARS,
      rateLimit: `${RATE_MAX} requests / 10 min per IP`,
    });
    return;
  }

  if (req.method !== 'POST') {
    res.status(405).json({ ok: false, code: 'method_not_allowed', message: 'Use POST.' });
    return;
  }

  if (!allowed) {
    res.status(403).json({ ok: false, code: 'origin_not_allowed', message: 'This origin may not use the translation API.' });
    return;
  }

  if (rateLimited(clientIp(req))) {
    res.status(429).json({ ok: false, code: 'rate_limited', message: 'Too many translation requests. Please wait a few minutes.' });
    return;
  }

  const { payload, error } = readPayload(req.body);
  if (!payload) {
    res.status(400).json({
      ok: false,
      code: error ?? 'invalid_request',
      message: error === 'text_too_long' ? `Text is longer than ${MAX_CHARS} characters.` : 'Invalid request body.',
    });
    return;
  }

  if (!key) {
    res.status(503).json({
      ok: false,
      code: 'translation_not_configured',
      message: 'AI translation is not configured. Built-in languages are still available.',
    });
    return;
  }

  const prompt = buildPrompt(payload);
  let result = await callGemini(PRIMARY_MODEL, prompt, key);
  if (!result.ok && (result.status === 404 || result.reason === 'NOT_FOUND') && FALLBACK_MODEL !== PRIMARY_MODEL) {
    result = await callGemini(FALLBACK_MODEL, prompt, key);
  }

  if (!result.ok || !result.text) {
    const isQuota = result.reason === 'RESOURCE_EXHAUSTED' || result.status === 429;
    res.status(isQuota ? 429 : 502).json({
      ok: false,
      code: isQuota ? 'upstream_rate_limited' : 'upstream_error',
      message: isQuota
        ? 'The translation service is busy. Please try again shortly.'
        : 'The translation service did not answer. Please try again shortly.',
    });
    return;
  }

  const parsed = parseJson(result.text);
  if (!parsed) {
    res.status(502).json({ ok: false, code: 'bad_model_output', message: 'The translation service returned an unusable answer.' });
    return;
  }

  const merged = mergeOutput(payload, parsed);
  res.setHeader('cache-control', 'no-store');
  res.status(200).json({ ok: true, target: payload.target, model: result.model, ...merged });
}
