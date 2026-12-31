/** 내장 번역이 완비된 15개 언어 (UI 라벨 + 표준 하우스 룰) */
export const BUILT_IN_LANGS = [
  'ko',
  'en',
  'ja',
  'zh',
  'zh-TW',
  'es',
  'fr',
  'de',
  'it',
  'pt',
  'th',
  'vi',
  'id',
  'ru',
  'ar',
] as const;

export type Lang = (typeof BUILT_IN_LANGS)[number];

/**
 * 화면에 선택된 언어. 내장 15개국어는 그대로 쓰고, 그 밖의 언어는
 * AI 번역 API가 라벨·본문을 채운다(예: 'pl', 'hi-TW' 등 임의 코드).
 */
export type LangCode = string;

export const isBuiltInLang = (code: string): code is Lang =>
  (BUILT_IN_LANGS as readonly string[]).includes(code);

export const baseLang = (code: string): string => code.split('-')[0].toLowerCase();

/** 오른쪽에서 왼쪽으로 읽는 언어 */
export const isRtlLang = (code: string): boolean =>
  ['ar', 'he', 'fa', 'ur', 'ps', 'yi', 'dv', 'ku', 'sd', 'ug'].includes(baseLang(code));

export const LANG_IDS: Lang[] = [...BUILT_IN_LANGS];

/**
 * Everything a host types into the editor. The whole object is what gets
 * compressed into the share link, so keep keys short and values plain.
 */
export interface GuideData {
  v: 1;
  /** 숙소명 */
  name: string;
  /** 한 줄 소개 */
  tagline: string;
  /** 지역 (도시/동네) */
  city: string;
  /** 주소·오시는 길 한 줄 */
  address: string;
  /** 호스트 연락처 (전화·이메일·메신저) */
  contact: string;
  checkIn: string;
  checkOut: string;
  wifiName: string;
  wifiPass: string;
  /** 표준 하우스 룰 id 목록 (rules.ts) */
  rules: string[];
  /** 직접 입력한 하우스 룰 */
  customRules: string[];
  /** 오시는 길 / 교통 */
  transport: string[];
  /** 맛집 */
  food: string[];
  /** 주변 볼거리 */
  nearby: string[];
  /** 호스트 한마디 */
  hostNote: string;
  /** 서울 여행 기념 K-포트레이트 카드 표시 (선택) */
  kPortrait: boolean;
}

export const emptyGuide = (): GuideData => ({
  v: 1,
  name: '',
  tagline: '',
  city: '',
  address: '',
  contact: '',
  checkIn: '16:00',
  checkOut: '11:00',
  wifiName: '',
  wifiPass: '',
  rules: ['no_smoking', 'quiet', 'shoes'],
  customRules: [],
  transport: [],
  food: [],
  nearby: [],
  hostNote: '',
  kPortrait: false,
});

/** 호스트가 직접 쓴 글 중 번역이 필요한 부분만 추린 것 */
export interface GuideText {
  name: string;
  tagline: string;
  city: string;
  address: string;
  customRules: string[];
  transport: string[];
  food: string[];
  nearby: string[];
  hostNote: string;
}

export const guideTextOf = (data: GuideData): GuideText => ({
  name: data.name,
  tagline: data.tagline,
  city: data.city,
  address: data.address,
  customRules: data.customRules,
  transport: data.transport,
  food: data.food,
  nearby: data.nearby,
  hostNote: data.hostNote,
});

/** 번역 API가 돌려준 문장을 원문 데이터 위에 덮어쓴다 */
export const applyGuideText = (data: GuideData, text: Partial<GuideText> | null): GuideData => {
  if (!text) return data;
  const pick = (next: unknown, prev: string) => (typeof next === 'string' && next.trim() ? next : prev);
  const pickList = (next: unknown, prev: string[]) =>
    Array.isArray(next) && next.some((v) => typeof v === 'string' && v.trim())
      ? next.filter((v): v is string => typeof v === 'string' && v.trim().length > 0)
      : prev;
  return {
    ...data,
    name: pick(text.name, data.name),
    tagline: pick(text.tagline, data.tagline),
    city: pick(text.city, data.city),
    address: pick(text.address, data.address),
    customRules: pickList(text.customRules, data.customRules),
    transport: pickList(text.transport, data.transport),
    food: pickList(text.food, data.food),
    nearby: pickList(text.nearby, data.nearby),
    hostNote: pick(text.hostNote, data.hostNote),
  };
};
