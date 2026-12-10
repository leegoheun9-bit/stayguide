export type Lang = 'ko' | 'en' | 'ja' | 'zh';

export const LANG_IDS: Lang[] = ['ko', 'en', 'ja', 'zh'];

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
});
