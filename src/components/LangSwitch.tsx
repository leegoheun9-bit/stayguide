import { LANGS } from '../i18n';
import type { Lang } from '../types';
import { cx } from '../lib/utils';

interface LangSwitchProps {
  value: Lang;
  onChange: (lang: Lang) => void;
  tone?: 'dark' | 'light';
  size?: 'sm' | 'md';
}

export function LangSwitch({ value, onChange, tone = 'light', size = 'sm' }: LangSwitchProps) {
  return (
    <div
      className={cx(
        'inline-flex items-center gap-0.5 rounded-full p-0.5',
        tone === 'dark' ? 'bg-white/10 ring-1 ring-white/15' : 'bg-white ring-1 ring-ink-100',
      )}
      role="group"
      aria-label="Language"
    >
      {LANGS.map((l) => {
        const active = l.id === value;
        return (
          <button
            key={l.id}
            type="button"
            onClick={() => onChange(l.id)}
            aria-pressed={active}
            className={cx(
              'rounded-full font-medium transition-colors',
              size === 'sm' ? 'px-2 py-1 text-[11px]' : 'px-3 py-1.5 text-xs',
              active
                ? tone === 'dark'
                  ? 'bg-sand-50 text-ink-900'
                  : 'bg-ink-900 text-sand-50'
                : tone === 'dark'
                  ? 'text-white/70 hover:text-white'
                  : 'text-ink-500 hover:text-ink-900',
            )}
          >
            {l.id === 'ko' ? 'KO' : l.id === 'en' ? 'EN' : l.id === 'ja' ? 'JA' : 'ZH'}
          </button>
        );
      })}
    </div>
  );
}
