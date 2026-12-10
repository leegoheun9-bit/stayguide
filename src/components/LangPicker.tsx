import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Check, Globe, Search, Sparkles } from 'lucide-react';
import type { GuideLabels } from '../i18n';
import { QUICK_LANGS, searchLangs, LANG_CATALOG } from '../i18n/catalog';
import { cx } from '../lib/utils';

interface LangPickerProps {
  value: string;
  onChange: (lang: string) => void;
  labels: GuideLabels;
  tone?: 'dark' | 'light';
  size?: 'sm' | 'md';
  /** 내장 번역이 없는 언어를 골랐을 때 AI 번역 상태 안내 */
  aiState?: 'none' | 'loading' | 'ok' | 'off';
}

const displayName = (code: string): string => {
  const meta = LANG_CATALOG.find((l) => l.code === code);
  if (meta) return meta.native;
  if (code.startsWith('x-')) return code.slice(2).replace(/[_-]+/g, ' ');
  return code.toUpperCase();
};

const shortLabel = (code: string): string => {
  const meta = LANG_CATALOG.find((l) => l.code === code);
  if (!meta) return displayName(code).slice(0, 8);
  if (code === 'zh') return '简体';
  if (code === 'zh-TW') return '繁體';
  return meta.native;
};

const PANEL_WIDTH = 336; // 21rem

export function LangPicker({ value, onChange, labels, tone = 'light', size = 'sm', aiState = 'none' }: LangPickerProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [custom, setCustom] = useState('');
  const [pos, setPos] = useState<{ top: number; left: number; width: number; maxHeight: number } | null>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  // 가이드 카드의 overflow-hidden에 잘리지 않도록 body로 띄워 fixed로 배치한다
  const place = useCallback(() => {
    const el = triggerRef.current;
    if (!el || typeof window === 'undefined') return;
    const rect = el.getBoundingClientRect();
    const width = Math.min(window.innerWidth * 0.92, PANEL_WIDTH);
    let left = rect.right - width;
    left = Math.max(8, Math.min(left, window.innerWidth - width - 8));
    const top = rect.bottom + 8;
    const maxHeight = Math.max(220, Math.min(window.innerHeight - top - 12, window.innerHeight * 0.66));
    setPos({ top, left, width, maxHeight });
  }, []);

  useEffect(() => {
    if (!open) return;
    place();
    const onDown = (event: MouseEvent | TouchEvent) => {
      const target = event.target as Node;
      if (triggerRef.current?.contains(target) || panelRef.current?.contains(target)) return;
      setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('touchstart', onDown);
    document.addEventListener('keydown', onKey);
    window.addEventListener('resize', place);
    window.addEventListener('scroll', place, true);
    window.setTimeout(() => searchRef.current?.focus(), 30);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('touchstart', onDown);
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', place);
      window.removeEventListener('scroll', place, true);
    };
  }, [open, place]);

  const results = useMemo(() => searchLangs(query), [query]);
  const quick = useMemo(() => searchLangs(query, QUICK_LANGS), [query]);
  const others = useMemo(() => results.filter((l) => !l.builtIn), [results]);

  const pick = (code: string) => {
    onChange(code);
    setOpen(false);
    setQuery('');
    setCustom('');
  };

  const submitCustom = () => {
    const text = custom.trim();
    if (!text) return;
    const match = searchLangs(text);
    const exact = match.find(
      (l) => l.native.toLowerCase() === text.toLowerCase() || l.en.toLowerCase() === text.toLowerCase(),
    );
    if (exact) {
      pick(exact.code);
      return;
    }
    if (match.length === 1) {
      pick(match[0].code);
      return;
    }
    pick(`x-${text.replace(/\s+/g, '_').slice(0, 24)}`);
  };

  const dark = tone === 'dark';

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label={labels.chooseLanguage}
        className={cx(
          'inline-flex items-center gap-1.5 rounded-full border font-medium transition-colors',
          dark
            ? 'border-white/15 bg-white/10 text-white/90 hover:bg-white/20'
            : 'border-ink-100 bg-white text-ink-700 hover:border-ink-300',
          size === 'sm' ? 'px-2.5 py-1 text-[11px]' : 'px-3 py-1.5 text-xs',
        )}
      >
        <Globe className="h-3.5 w-3.5 shrink-0 opacity-80" />
        <span className="max-w-[7.5rem] truncate">{shortLabel(value)}</span>
        {aiState === 'loading' && <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-clay-400" />}
        {aiState === 'ok' && <Sparkles className="h-3 w-3 text-clay-400" />}
      </button>

      {open &&
        pos &&
        createPortal(
          <div
            ref={panelRef}
            role="dialog"
            aria-label={labels.chooseLanguage}
            style={{ top: pos.top, left: pos.left, width: pos.width, maxHeight: pos.maxHeight }}
            className={cx(
              'fixed z-[70] flex flex-col overflow-hidden rounded-2xl border shadow-card',
              dark ? 'border-white/15 bg-ink-900 text-white' : 'border-ink-100 bg-white text-ink-900',
            )}
          >
            <div className={cx('border-b px-3 py-2.5', dark ? 'border-white/10' : 'border-ink-100')}>
              <div className={cx('flex items-center gap-2 rounded-lg px-2 py-1.5', dark ? 'bg-white/10' : 'bg-sand-100')}>
                <Search className={cx('h-3.5 w-3.5 shrink-0', dark ? 'text-white/60' : 'text-ink-300')} />
                <input
                  ref={searchRef}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={labels.searchLanguage}
                  aria-label={labels.searchLanguage}
                  className={cx(
                    'w-full bg-transparent text-[12.5px] outline-none',
                    dark ? 'text-white placeholder:text-white/40' : 'text-ink-900 placeholder:text-ink-300',
                  )}
                />
              </div>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto px-3 py-2.5">
              {quick.length > 0 && (
                <>
                  <div
                    className={cx(
                      'mb-1.5 px-1 text-[9.5px] font-semibold uppercase tracking-[0.14em]',
                      dark ? 'text-white/40' : 'text-ink-300',
                    )}
                  >
                    {labels.popularLanguages}
                  </div>
                  <div className="grid grid-cols-2 gap-1 pb-2">
                    {quick.map((l) => {
                      const active = l.code === value;
                      return (
                        <button
                          key={l.code}
                          type="button"
                          onClick={() => pick(l.code)}
                          aria-pressed={active}
                          className={cx(
                            'flex items-center justify-between gap-1 rounded-lg px-2 py-1.5 text-left text-[12px] transition-colors',
                            active
                              ? dark
                                ? 'bg-sand-50 font-semibold text-ink-900'
                                : 'bg-ink-900 font-semibold text-sand-50'
                              : dark
                                ? 'hover:bg-white/10'
                                : 'hover:bg-sand-100',
                          )}
                        >
                          <span className="truncate">{l.native}</span>
                          {active && <Check className="h-3 w-3 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                </>
              )}

              {others.length > 0 && (
                <>
                  <div
                    className={cx(
                      'mb-1.5 border-t px-1 pt-2.5 text-[9.5px] font-semibold uppercase tracking-[0.14em]',
                      dark ? 'border-white/10 text-white/40' : 'border-ink-100 text-ink-300',
                    )}
                  >
                    {labels.allLanguages}
                  </div>
                  <ul className="space-y-0.5">
                    {others.map((l) => {
                      const active = l.code === value;
                      return (
                        <li key={l.code}>
                          <button
                            type="button"
                            onClick={() => pick(l.code)}
                            aria-pressed={active}
                            className={cx(
                              'flex w-full items-center justify-between gap-2 rounded-lg px-2 py-1.5 text-left text-[12px] transition-colors',
                              active
                                ? dark
                                  ? 'bg-sand-50 font-semibold text-ink-900'
                                  : 'bg-ink-900 font-semibold text-sand-50'
                                : dark
                                  ? 'hover:bg-white/10'
                                  : 'hover:bg-sand-100',
                            )}
                          >
                            <span className="truncate">{l.native}</span>
                            <span
                              className={cx(
                                'shrink-0 text-[10px]',
                                active ? 'opacity-70' : dark ? 'text-white/35' : 'text-ink-300',
                              )}
                            >
                              {l.en}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </>
              )}

              {results.length === 0 && (
                <p className={cx('px-1 py-2 text-[12px]', dark ? 'text-white/50' : 'text-ink-300')}>
                  {labels.otherLanguage}
                </p>
              )}

              {/* 목록에 없는 언어는 이름을 직접 적어 AI 번역을 받는다 */}
              <div className={cx('mt-2 border-t pt-2.5', dark ? 'border-white/10' : 'border-ink-100')}>
                <div
                  className={cx(
                    'mb-1 px-1 text-[9.5px] font-semibold uppercase tracking-[0.14em]',
                    dark ? 'text-white/40' : 'text-ink-300',
                  )}
                >
                  {labels.otherLanguage}
                </div>
                <div className="flex gap-1.5">
                  <input
                    value={custom}
                    onChange={(e) => setCustom(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        submitCustom();
                      }
                    }}
                    maxLength={24}
                    aria-label={labels.otherLanguage}
                    className={cx(
                      'min-w-0 flex-1 rounded-lg border px-2 py-1.5 text-[12px] outline-none',
                      dark
                        ? 'border-white/15 bg-white/5 text-white placeholder:text-white/35'
                        : 'border-ink-100 bg-white text-ink-900 placeholder:text-ink-300 focus:border-teal-500',
                    )}
                    placeholder="Polski · हिन्दी · Türkçe"
                  />
                  <button
                    type="button"
                    onClick={submitCustom}
                    className={cx(
                      'shrink-0 rounded-lg px-2.5 py-1.5 text-[11.5px] font-semibold transition-colors',
                      dark ? 'bg-sand-50 text-ink-900' : 'bg-teal-600 text-white hover:bg-teal-700',
                    )}
                  >
                    {labels.translateAction}
                  </button>
                </div>
              </div>

              {aiState === 'off' && (
                <p
                  className={cx(
                    'mt-2 rounded-lg px-2 py-1.5 text-[10.5px] leading-relaxed',
                    dark ? 'bg-white/5 text-white/60' : 'bg-sand-100 text-ink-500',
                  )}
                >
                  {labels.hostOriginal}
                </p>
              )}
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
