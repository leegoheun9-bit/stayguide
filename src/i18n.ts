import type { Lang } from './types';

export const LANGS: { id: Lang; label: string; native: string }[] = [
  { id: 'ko', label: '한국어', native: '한국어' },
  { id: 'en', label: 'English', native: 'English' },
  { id: 'ja', label: '日本語', native: '日本語' },
  { id: 'zh', label: '中文', native: '中文' },
];

export interface GuideLabels {
  guide: string;
  checkIn: string;
  checkOut: string;
  wifi: string;
  network: string;
  password: string;
  copy: string;
  copied: string;
  contact: string;
  houseRules: string;
  gettingHere: string;
  eat: string;
  around: string;
  hostNote: string;
  madeWith: string;
  address: string;
  sampleNote: string;
  photoNote: string;
  noContent: string;
  scanHint: string;
  untitled: string;
}

export const GUIDE_LABELS: Record<Lang, GuideLabels> = {
  ko: {
    guide: '게스트 가이드',
    checkIn: '체크인',
    checkOut: '체크아웃',
    wifi: '와이파이',
    network: '네트워크 이름',
    password: '비밀번호',
    copy: '복사',
    copied: '복사됨',
    contact: '호스트 연락처',
    houseRules: '하우스 룰',
    gettingHere: '오시는 길',
    eat: '맛집',
    around: '주변 안내',
    hostNote: '호스트 한마디',
    madeWith: 'StayGuide로 만든 가이드북',
    address: '주소',
    sampleNote: 'StayGuide 샘플 · 와이파이 정보는 예시입니다',
    photoNote: '숙소 사진은 에어비앤비·부킹닷컴 목록에서 확인하세요',
    noContent: '호스트가 아직 내용을 입력하지 않았습니다.',
    scanHint: '객실에 붙여 두면 게스트가 QR을 찍어 바로 확인합니다',
    untitled: '우리 숙소',
  },
  en: {
    guide: 'Guest Guide',
    checkIn: 'Check-in',
    checkOut: 'Check-out',
    wifi: 'Wi-Fi',
    network: 'Network',
    password: 'Password',
    copy: 'Copy',
    copied: 'Copied',
    contact: 'Host contact',
    houseRules: 'House rules',
    gettingHere: 'Getting here',
    eat: 'Where to eat',
    around: 'Around the stay',
    hostNote: 'A note from your host',
    madeWith: 'Guide made with StayGuide',
    address: 'Address',
    sampleNote: 'StayGuide sample · Wi-Fi details are examples',
    photoNote: 'See photos on the Airbnb / Booking.com listing',
    noContent: 'Your host has not added this section yet.',
    scanHint: 'Leave this in the room — guests scan and the guide opens',
    untitled: 'Your stay',
  },
  ja: {
    guide: 'ゲストガイド',
    checkIn: 'チェックイン',
    checkOut: 'チェックアウト',
    wifi: 'Wi-Fi',
    network: 'ネットワーク名',
    password: 'パスワード',
    copy: 'コピー',
    copied: 'コピーしました',
    contact: 'ホスト連絡先',
    houseRules: 'ハウスルール',
    gettingHere: 'アクセス',
    eat: 'おすすめグルメ',
    around: '周辺案内',
    hostNote: 'ホストからのひとこと',
    madeWith: 'StayGuideで作成したガイド',
    address: '住所',
    sampleNote: 'StayGuide サンプル · Wi-Fi情報は例です',
    photoNote: '室内写真はAirbnb・Booking.comの掲載ページをご覧ください',
    noContent: 'ホストはまだこの項目を入力していません。',
    scanHint: '客室に置いておくと、ゲストがQRを読み取ってすぐ確認できます',
    untitled: '宿名未設定',
  },
  zh: {
    guide: '住客指南',
    checkIn: '入住',
    checkOut: '退房',
    wifi: '无线网络',
    network: '网络名称',
    password: '密码',
    copy: '复制',
    copied: '已复制',
    contact: '房东联系方式',
    houseRules: '入住须知',
    gettingHere: '如何抵达',
    eat: '美食推荐',
    around: '周边指南',
    hostNote: '房东留言',
    madeWith: '使用 StayGuide 制作的指南',
    address: '地址',
    sampleNote: 'StayGuide 示例 · Wi-Fi 信息仅为示范',
    photoNote: '房间照片请查看 Airbnb / Booking.com 房源页面',
    noContent: '房东尚未填写此项内容。',
    scanHint: '放在房间内，客人扫码即可查看',
    untitled: '住宿名称',
  },
};
