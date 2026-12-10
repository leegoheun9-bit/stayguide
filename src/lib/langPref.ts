import { detectLang } from '../i18n/catalog';

const KEY = 'stayguide:lang';

/** 게스트가 지난번에 고른 언어 → 없으면 브라우저 언어 → 없으면 영어 */
export function initialLang(): string {
  try {
    const saved = localStorage.getItem(KEY);
    if (saved && saved.trim()) return saved.trim();
  } catch {
    // private mode
  }
  if (typeof navigator === 'undefined') return 'en';
  const candidates = navigator.languages?.length ? navigator.languages : [navigator.language];
  return detectLang(candidates.filter(Boolean));
}

export function rememberLang(code: string) {
  try {
    localStorage.setItem(KEY, code);
  } catch {
    // ignore
  }
}
