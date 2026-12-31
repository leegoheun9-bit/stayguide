import { useState } from 'react';
import {
  Check,
  Clock,
  Copy,
  Info,
  Mail,
  MapPin,
  Smartphone,
  Sparkles,
  Wifi,
} from 'lucide-react';
import type { GuideData } from '../types';
import { isRtlLang } from '../types';
import type { GuideLabels } from '../i18n';
import { getLabels } from '../i18n';
import { ruleById, ruleText } from '../data/rules';
import type { RuleDef, RuleText } from '../data/rules';
import { copyText, cx } from '../lib/utils';
import { KeepsakeCard } from './KeepsakeCard';
import { LangPicker } from './LangPicker';

interface GuideViewProps {
  data: GuideData;
  lang: string;
  /** 번역된 UI 라벨 (없으면 내장 15개국어 / 영어) */
  labels?: GuideLabels;
  /** 번역된 표준 하우스 룰 (없으면 내장 문구) */
  ruleTexts?: Record<string, RuleText>;
  onLangChange?: (lang: string) => void;
  /** 게스트에게 보여 줄 AI 번역 상태 */
  aiState?: 'none' | 'loading' | 'ok' | 'off';
  /** 하단에 덧붙일 안내 한 줄 */
  notice?: string;
  /** 낙원하우스 샘플임을 표시 */
  sample?: boolean;
  className?: string;
}

function SectionTitle({ index, title }: { index: string; title: string }) {
  return (
    <div className="flex items-baseline gap-2.5">
      <span className="font-mono text-[10px] tracking-[0.14em] text-clay-500">{index}</span>
      <h2 className="text-[13px] font-semibold uppercase tracking-[0.14em] text-ink-700">{title}</h2>
    </div>
  );
}

function CopyChip({ text, label, done }: { text: string; label: string; done: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        const ok = await copyText(text);
        if (ok) {
          setCopied(true);
          window.setTimeout(() => setCopied(false), 1600);
        }
      }}
      className={cx(
        'inline-flex shrink-0 items-center gap-1 rounded-md px-1.5 py-1 text-[10px] font-medium transition-colors',
        copied ? 'bg-teal-500/20 text-teal-500' : 'bg-white/10 text-white/70 hover:bg-white/20 hover:text-white',
      )}
    >
      {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
      {copied ? done : label}
    </button>
  );
}

export function GuideView({
  data,
  lang,
  labels,
  ruleTexts,
  onLangChange,
  aiState = 'none',
  notice,
  sample = false,
  className,
}: GuideViewProps) {
  const t = labels ?? getLabels(lang);
  const rules = data.rules.map(ruleById).filter((r): r is RuleDef => Boolean(r));
  const rtl = isRtlLang(lang);
  const hasWiFi = Boolean(data.wifiName || data.wifiPass);
  const empty = (label: string) => (
    <p className="text-[12.5px] leading-relaxed text-ink-300">{label}</p>
  );

  const bullets = (items: string[]) => (
    <ul className="space-y-2.5">
      {items.map((item, i) => (
        <li key={`${i}-${item.slice(0, 12)}`} className="flex gap-2.5 text-[13px] leading-relaxed text-ink-700">
          <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-clay-500" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );

  return (
    <article
      dir={rtl ? 'rtl' : 'ltr'}
      lang={lang}
      className={cx(
        'mx-auto w-full max-w-[480px] overflow-hidden rounded-[26px] border border-ink-100 bg-white shadow-card',
        className,
      )}
    >
      {/* Cover */}
      <header className="relative overflow-hidden bg-ink-900 px-6 pb-7 pt-5 text-sand-50">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              'radial-gradient(circle at 82% -10%, rgba(31,122,108,0.55), transparent 55%), radial-gradient(circle at 10% 120%, rgba(210,104,63,0.35), transparent 50%)',
          }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)',
            backgroundSize: '22px 22px',
          }}
        />
        <div className="relative">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-sand-200/70">
              <Sparkles className="h-3 w-3" /> {t.guide}
            </span>
            {onLangChange && (
              <LangPicker value={lang} onChange={onLangChange} labels={t} tone="dark" aiState={aiState} />
            )}
          </div>

          <h1 className="mt-5 font-display text-[30px] leading-[1.15] tracking-tight text-white">
            {data.name || t.untitled}
          </h1>

          {(data.address || data.city) && (
            <p className="mt-2.5 flex items-start gap-1.5 text-[12.5px] leading-relaxed text-sand-200/80">
              <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-clay-400" />
              <span>{data.address || data.city}</span>
            </p>
          )}

          {data.tagline && (
            <p className="mt-3 border-s-2 border-clay-400/70 ps-3 text-[12.5px] leading-relaxed text-sand-100/90">
              {data.tagline}
            </p>
          )}
        </div>
      </header>

      {/* Quick facts */}
      <div className="grid grid-cols-2 gap-px border-b border-ink-100 bg-ink-100">
        <div className="bg-white px-5 py-4">
          <div className="flex items-center gap-1.5 text-[10.5px] font-medium uppercase tracking-[0.12em] text-ink-300">
            <Clock className="h-3 w-3" /> {t.checkIn}
          </div>
          <div className="mt-1 font-mono text-[19px] font-semibold text-ink-900">{data.checkIn || '—'}</div>
        </div>
        <div className="bg-white px-5 py-4">
          <div className="flex items-center gap-1.5 text-[10.5px] font-medium uppercase tracking-[0.12em] text-ink-300">
            <Clock className="h-3 w-3" /> {t.checkOut}
          </div>
          <div className="mt-1 font-mono text-[19px] font-semibold text-ink-900">{data.checkOut || '—'}</div>
        </div>
      </div>

      {/* Contact */}
      <div className="flex items-center gap-3 border-b border-ink-100 px-5 py-3.5">
        <Mail className="h-4 w-4 shrink-0 text-teal-600" />
        <div className="min-w-0">
          <div className="text-[10.5px] font-medium uppercase tracking-[0.12em] text-ink-300">{t.contact}</div>
          {data.contact ? (
            <a
              href={data.contact.includes('@') ? `mailto:${data.contact}` : undefined}
              className="block truncate text-[13px] font-medium text-ink-700 underline-offset-2 hover:underline"
            >
              {data.contact}
            </a>
          ) : (
            <div className="text-[13px] text-ink-300">—</div>
          )}
        </div>
      </div>

      {/* Wi-Fi */}
      {hasWiFi && (
        <div className="px-5 pt-5">
          <div className="rounded-2xl bg-ink-900 px-4 py-4 text-white">
            <div className="flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-sand-200/60">
              <Wifi className="h-3.5 w-3.5" /> {t.wifi}
            </div>
            <div className="mt-3 space-y-2">
              <div className="flex items-center justify-between gap-2 rounded-lg bg-white/[0.06] px-2.5 py-2">
                <div className="min-w-0">
                  <div className="text-[9.5px] uppercase tracking-[0.12em] text-white/40">{t.network}</div>
                  <div className="truncate font-mono text-[13px] text-white">{data.wifiName || '—'}</div>
                </div>
                {data.wifiName && <CopyChip text={data.wifiName} label={t.copy} done={t.copied} />}
              </div>
              <div className="flex items-center justify-between gap-2 rounded-lg bg-white/[0.06] px-2.5 py-2">
                <div className="min-w-0">
                  <div className="text-[9.5px] uppercase tracking-[0.12em] text-white/40">{t.password}</div>
                  <div className="truncate font-mono text-[13px] text-white">{data.wifiPass || '—'}</div>
                </div>
                {data.wifiPass && <CopyChip text={data.wifiPass} label={t.copy} done={t.copied} />}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* House rules */}
      <section className="px-5 pb-2 pt-6">
        <SectionTitle index="01" title={t.houseRules} />
        <ul className="mt-4 space-y-3.5">
          {rules.map((rule) => {
            const Icon = rule.icon;
            const text = ruleTexts?.[rule.id] ?? ruleText(rule.id, lang);
            if (!text) return null;
            return (
              <li key={rule.id} className="flex gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-sand-100 text-ink-700">
                  <Icon className="h-4 w-4" />
                </span>
                <div className="pt-0.5">
                  <div className="text-[13px] font-semibold leading-snug text-ink-900">{text.title}</div>
                  <p className="mt-0.5 text-[12px] leading-relaxed text-ink-500">{text.desc}</p>
                </div>
              </li>
            );
          })}
          {data.customRules.map((rule, i) => (
            <li key={`custom-${i}`} className="flex gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-sand-100 text-ink-700">
                <Info className="h-4 w-4" />
              </span>
              <p className="pt-1.5 text-[12.5px] leading-relaxed text-ink-700">{rule}</p>
            </li>
          ))}
          {rules.length === 0 && data.customRules.length === 0 && empty(t.noContent)}
        </ul>
      </section>

      {/* Getting here */}
      <section className="px-5 pb-2 pt-6">
        <SectionTitle index="02" title={t.gettingHere} />
        <div className="mt-4">{data.transport.length ? bullets(data.transport) : empty(t.noContent)}</div>
      </section>

      {/* Food */}
      {data.food.length > 0 && (
        <section className="px-5 pb-2 pt-6">
          <SectionTitle index="03" title={t.eat} />
          <div className="mt-4">{bullets(data.food)}</div>
        </section>
      )}

      {/* Around */}
      {data.nearby.length > 0 && (
        <section className="px-5 pb-2 pt-6">
          <SectionTitle index="04" title={t.around} />
          <div className="mt-4">{bullets(data.nearby)}</div>
        </section>
      )}

      {/* Host note */}
      {data.hostNote && (
        <section className="px-5 pt-6">
          <div className="rounded-2xl border border-sand-200 bg-sand-50 px-4 py-4">
            <div className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-clay-500">
              {t.hostNote}
            </div>
            <p className="mt-2 text-[12.5px] leading-relaxed text-ink-700">{data.hostNote}</p>
          </div>
        </section>
      )}

      {/* 서울 여행 기념 K-포트레이트 (선택 카드) */}
      {data.kPortrait && <KeepsakeCard labels={t} />}

      {/* Footer */}
      <footer className="mt-6 border-t border-ink-100 px-5 py-4">
        <div className="flex items-center gap-1.5 text-[10.5px] text-ink-300">
          <Smartphone className="h-3 w-3" />
          <span>{t.madeWith}</span>
        </div>
        {notice && (
          <p className="mt-1.5 text-[10px] leading-relaxed text-ink-300">{notice}</p>
        )}
        {sample && (
          <p className="mt-1.5 text-[10px] text-ink-300">{t.sampleNote}</p>
        )}
      </footer>
    </article>
  );
}

