/**
 * 전 세계 주요 언어 목록 — 게스트가 자기 언어를 찾는 드롭다운에 쓴다.
 * native는 그 언어로 쓴 이름(검색·표시용), en은 영어 이름(정렬·검색용).
 * 내장 번역이 있는 15개 언어도 여기 포함되어 있고, 그 밖의 언어는
 * AI 번역 API가 라벨과 본문을 채운다.
 */
export interface LangMeta {
  /** BCP-47 계열 코드 (예: 'pt-BR' 대신 'pt'로 묶음) */
  code: string;
  /** 그 언어로 쓴 이름 */
  native: string;
  /** 영어 이름 */
  en: string;
  /** 내장 UI 번역이 있는지 (BUILT_IN_LANGS 와 일치) */
  builtIn?: boolean;
}

export const LANG_CATALOG: LangMeta[] = [
  { code: 'af', native: 'Afrikaans', en: 'Afrikaans' },
  { code: 'sq', native: 'Shqip', en: 'Albanian' },
  { code: 'am', native: 'አማርኛ', en: 'Amharic' },
  { code: 'ar', native: 'العربية', en: 'Arabic', builtIn: true },
  { code: 'hy', native: 'Հայերեն', en: 'Armenian' },
  { code: 'az', native: 'Azərbaycanca', en: 'Azerbaijani' },
  { code: 'eu', native: 'Euskara', en: 'Basque' },
  { code: 'be', native: 'Беларуская', en: 'Belarusian' },
  { code: 'bn', native: 'বাংলা', en: 'Bengali' },
  { code: 'bs', native: 'Bosanski', en: 'Bosnian' },
  { code: 'bg', native: 'Български', en: 'Bulgarian' },
  { code: 'my', native: 'မြန်မာဘာသာ', en: 'Burmese' },
  { code: 'ca', native: 'Català', en: 'Catalan' },
  { code: 'zh', native: '中文 简体', en: 'Chinese (Simplified)', builtIn: true },
  { code: 'zh-TW', native: '中文 繁體', en: 'Chinese (Traditional)', builtIn: true },
  { code: 'hr', native: 'Hrvatski', en: 'Croatian' },
  { code: 'cs', native: 'Čeština', en: 'Czech' },
  { code: 'da', native: 'Dansk', en: 'Danish' },
  { code: 'nl', native: 'Nederlands', en: 'Dutch' },
  { code: 'en', native: 'English', en: 'English', builtIn: true },
  { code: 'et', native: 'Eesti', en: 'Estonian' },
  { code: 'fil', native: 'Filipino', en: 'Filipino' },
  { code: 'fi', native: 'Suomi', en: 'Finnish' },
  { code: 'fr', native: 'Français', en: 'French', builtIn: true },
  { code: 'gl', native: 'Galego', en: 'Galician' },
  { code: 'ka', native: 'ქართული', en: 'Georgian' },
  { code: 'de', native: 'Deutsch', en: 'German', builtIn: true },
  { code: 'el', native: 'Ελληνικά', en: 'Greek' },
  { code: 'gu', native: 'ગુજરાતી', en: 'Gujarati' },
  { code: 'ht', native: 'Kreyòl ayisyen', en: 'Haitian Creole' },
  { code: 'he', native: 'עברית', en: 'Hebrew' },
  { code: 'hi', native: 'हिन्दी', en: 'Hindi' },
  { code: 'hu', native: 'Magyar', en: 'Hungarian' },
  { code: 'is', native: 'Íslenska', en: 'Icelandic' },
  { code: 'id', native: 'Bahasa Indonesia', en: 'Indonesian', builtIn: true },
  { code: 'ga', native: 'Gaeilge', en: 'Irish' },
  { code: 'it', native: 'Italiano', en: 'Italian', builtIn: true },
  { code: 'ja', native: '日本語', en: 'Japanese', builtIn: true },
  { code: 'jv', native: 'Basa Jawa', en: 'Javanese' },
  { code: 'kn', native: 'ಕನ್ನಡ', en: 'Kannada' },
  { code: 'kk', native: 'Қазақ тілі', en: 'Kazakh' },
  { code: 'km', native: 'ខ្មែរ', en: 'Khmer' },
  { code: 'ko', native: '한국어', en: 'Korean', builtIn: true },
  { code: 'ky', native: 'Кыргызча', en: 'Kyrgyz' },
  { code: 'lo', native: 'ລາວ', en: 'Lao' },
  { code: 'lv', native: 'Latviešu', en: 'Latvian' },
  { code: 'lt', native: 'Lietuvių', en: 'Lithuanian' },
  { code: 'lb', native: 'Lëtzebuergesch', en: 'Luxembourgish' },
  { code: 'mk', native: 'Македонски', en: 'Macedonian' },
  { code: 'ms', native: 'Bahasa Melayu', en: 'Malay' },
  { code: 'ml', native: 'മലയാളം', en: 'Malayalam' },
  { code: 'mt', native: 'Malti', en: 'Maltese' },
  { code: 'mr', native: 'मराठी', en: 'Marathi' },
  { code: 'mn', native: 'Монгол', en: 'Mongolian' },
  { code: 'ne', native: 'नेपाली', en: 'Nepali' },
  { code: 'no', native: 'Norsk', en: 'Norwegian' },
  { code: 'fa', native: 'فارسی', en: 'Persian' },
  { code: 'pl', native: 'Polski', en: 'Polish' },
  { code: 'pt', native: 'Português', en: 'Portuguese', builtIn: true },
  { code: 'pa', native: 'ਪੰਜਾਬੀ', en: 'Punjabi' },
  { code: 'ro', native: 'Română', en: 'Romanian' },
  { code: 'ru', native: 'Русский', en: 'Russian', builtIn: true },
  { code: 'sr', native: 'Српски', en: 'Serbian' },
  { code: 'si', native: 'සිංහල', en: 'Sinhala' },
  { code: 'sk', native: 'Slovenčina', en: 'Slovak' },
  { code: 'sl', native: 'Slovenščina', en: 'Slovenian' },
  { code: 'so', native: 'Soomaali', en: 'Somali' },
  { code: 'es', native: 'Español', en: 'Spanish', builtIn: true },
  { code: 'sw', native: 'Kiswahili', en: 'Swahili' },
  { code: 'sv', native: 'Svenska', en: 'Swedish' },
  { code: 'tg', native: 'Тоҷикӣ', en: 'Tajik' },
  { code: 'ta', native: 'தமிழ்', en: 'Tamil' },
  { code: 'te', native: 'తెలుగు', en: 'Telugu' },
  { code: 'th', native: 'ภาษาไทย', en: 'Thai', builtIn: true },
  { code: 'tr', native: 'Türkçe', en: 'Turkish' },
  { code: 'tk', native: 'Türkmençe', en: 'Turkmen' },
  { code: 'uk', native: 'Українська', en: 'Ukrainian' },
  { code: 'ur', native: 'اردو', en: 'Urdu' },
  { code: 'uz', native: "O'zbekcha", en: 'Uzbek' },
  { code: 'vi', native: 'Tiếng Việt', en: 'Vietnamese', builtIn: true },
  { code: 'cy', native: 'Cymraeg', en: 'Welsh' },
  { code: 'yi', native: 'ייִדיש', en: 'Yiddish' },
  { code: 'zu', native: 'isiZulu', en: 'Zulu' },
];

const byCode = new Map(LANG_CATALOG.map((l) => [l.code.toLowerCase(), l]));

/** 자주 쓰는 대표 언어(내장 15개국어) — 언어 선택기 상단에 먼저 보여 준다 */
export const QUICK_LANGS: LangMeta[] = LANG_CATALOG.filter((l) => l.builtIn);

export const lookupLang = (code: string): LangMeta | undefined =>
  byCode.get(code.trim().toLowerCase()) ??
  LANG_CATALOG.find((l) => l.code.split('-')[0].toLowerCase() === code.trim().toLowerCase());

/** 브라우저 언어(ko-KR, en-US…)를 카탈로그 코드로 맞춘다 */
export function detectLang(candidates: readonly string[]): string {
  for (const raw of candidates) {
    const code = raw.trim();
    if (!code) continue;
    const lower = code.toLowerCase();
    // 브라우저는 中文을 zh-CN / zh-TW / zh-Hant / zh-Hant-TW 등으로 보낸다
    if (lower.startsWith('zh')) return /hant|tw|hk|mo/.test(lower) ? 'zh-TW' : 'zh';
    const exact = byCode.get(lower);
    if (exact) return exact.code;
    const base = lower.split('-')[0];
    const match = LANG_CATALOG.find((l) => l.code.split('-')[0].toLowerCase() === base && !l.code.includes('-'));
    if (match) return match.code;
  }
  return 'en';
}

export const langName = (code: string): string => {
  const meta = lookupLang(code);
  if (meta) return meta.native;
  return code.startsWith('x-') ? code.slice(2).replace(/-/g, ' ') : code;
};

export const langEnglishName = (code: string): string => lookupLang(code)?.en ?? langName(code);

/** 검색어로 언어 찾기 (원어 이름·영어 이름·코드) */
export function searchLangs(query: string, list: LangMeta[] = LANG_CATALOG): LangMeta[] {
  const q = query.trim().toLowerCase();
  if (!q) return list;
  return list.filter(
    (l) =>
      l.native.toLowerCase().includes(q) ||
      l.en.toLowerCase().includes(q) ||
      l.code.toLowerCase() === q ||
      l.code.toLowerCase().startsWith(`${q}-`),
  );
}
