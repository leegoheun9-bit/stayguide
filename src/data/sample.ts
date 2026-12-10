import type { GuideData, Lang } from '../types';

/**
 * 낙원하우스(서울 마포) 실제 운영 정보를 담은 4개국어 샘플.
 * 체크인 16:00 / 체크아웃 11:00, 대흥역 6호선 1·2번 출구, 공항리무진 6015 공덕역,
 * 24시간 외국인 관광안내 1330 등은 호스트가 기존에 안내해 온 사실과 일치한다.
 * 와이파이 값은 샘플 표시용 예시이며 실제 비밀번호가 아니다.
 */
const SHARED = {
  v: 1 as const,
  contact: 'leegoheun9@gmail.com',
  checkIn: '16:00',
  checkOut: '11:00',
  wifiName: 'NakwonHouse_Guest',
  wifiPass: 'stay-nakwon',
  rules: ['no_smoking', 'quiet', 'shoes', 'trash', 'no_party', 'kitchen', 'boiler', 'key'],
};

export const NAKWON_SAMPLE: Record<Lang, GuideData> = {
  ko: {
    ...SHARED,
    name: '낙원하우스',
    tagline: '서울 마포, 대흥역 근처의 조용한 게스트하우스',
    city: '서울 마포구 대흥동',
    address: '서울 마포구 대흥동 · 지하철 6호선 대흥역 1·2번 출구 방면',
    customRules: ['체크인 전 궁금한 점은 이메일로 언제든 물어보세요.'],
    transport: [
      '공항 리무진 6015번 · 인천공항 T1·T2 → 공덕역 하차',
      '지하철 6호선 대흥역 1·2번 출구 (공덕역에서 한 정거장)',
      '심야 도착 시 공덕역에서 택시로 이동하세요',
      '24시간 외국인 관광안내 1330 (영어·일본어·중국어)',
    ],
    food: [
      '경의선 숲길 카페·베이커리 (도보 5분)',
      '마포 갈매기살 골목 (마포역 인근)',
      '광장시장 빈대떡·칼국수 (지하철 15분)',
      '인사동 사찰음식·비빔밥 (지하철 15분)',
    ],
    nearby: [
      '경의선 숲길 공원 (도보 5분)',
      '홍대·연남동 (지하철 또는 도보)',
      '청계천·광화문 (5호선 환승, 10~15분)',
      '창덕궁·북촌 한옥마을 (지하철 10~15분)',
    ],
    hostNote:
      '도착 전 궁금한 점은 언제든 메시지로 물어보세요. 서울에서 편안한 며칠이 되도록 돕겠습니다.',
  },
  en: {
    ...SHARED,
    name: 'Nakwon House',
    tagline: 'A quiet guesthouse in Mapo, Seoul — near Daeheung Station',
    city: 'Daeheung-dong, Mapo-gu, Seoul',
    address: 'Daeheung-dong, Mapo-gu, Seoul · Subway Line 6, Daeheung Stn Exits 1–2',
    customRules: ['Questions before check-in? Email me any time.'],
    transport: [
      'Airport Limousine Bus 6015 · Incheon Airport T1/T2 → get off at Gongdeok Stn',
      'Subway Line 6, Daeheung Stn Exits 1–2 (one stop from Gongdeok)',
      'Arriving late at night? Take a taxi from Gongdeok Stn',
      '24/7 tourist hotline 1330 (English · Japanese · Chinese)',
    ],
    food: [
      'Gyeongui Line Forest Park cafés & bakeries (5 min on foot)',
      'Mapo grilled pork alley near Mapo Stn',
      'Gwangjang Market bindaetteok & knife noodles (15 min by subway)',
      'Temple food & bibimbap in Insadong (15 min by subway)',
    ],
    nearby: [
      'Gyeongui Line Forest Park (5 min on foot)',
      'Hongdae & Yeonnam-dong (subway or walk)',
      'Cheonggyecheon Stream & Gwanghwamun (Line 5, 10–15 min)',
      'Changdeokgung Palace & Bukchon Hanok Village (10–15 min by subway)',
    ],
    hostNote:
      'Message me any time before you arrive. I will help you make the most of your days in Seoul.',
  },
  ja: {
    ...SHARED,
    name: '楽園ハウス（Nakwon House）',
    tagline: 'ソウル麻浦、大興（テフン）駅近くの静かなゲストハウス',
    city: 'ソウル 麻浦区 大興洞',
    address: 'ソウル 麻浦区 大興洞 · 地下鉄6号線 大興駅 1・2番出口方面',
    customRules: ['チェックイン前のご質問は、いつでもメールでお問い合わせください。'],
    transport: [
      '空港リムジン 6015番 · 仁川空港 T1/T2 → 孔徳（コンドク）駅で下車',
      '地下鉄6号線 大興駅 1・2番出口（孔徳駅から1駅）',
      '深夜到着の場合は孔徳駅からタクシーをご利用ください',
      '24時間 外国人観光案内 1330（英語・日本語・中国語）',
    ],
    food: [
      '京義線の森の道 カフェ・ベーカリー（徒歩5分）',
      '麻浦（マポ）焼肉横丁（麻浦駅周辺）',
      '広蔵（クァンジャン）市場のピンデトッ・カルグクス（地下鉄15分）',
      '仁寺洞（インサドン）の精進料理・ビビンバ（地下鉄15分）',
    ],
    nearby: [
      '京義線の森の道公園（徒歩5分）',
      '弘大（ホンデ）・延南洞（ヨンナムドン）',
      '清渓川（チョンゲチョン）・光化門（クァンファムン）（5号線乗換、10〜15分）',
      '昌徳宮（チャンドックン）・北村韓屋村（地下鉄10〜15分）',
    ],
    hostNote:
      'ご到着前のご質問はいつでもメッセージでお送りください。ソウルでの滞在が快適になるようお手伝いします。',
  },
  zh: {
    ...SHARED,
    name: '乐园之家（Nakwon House）',
    tagline: '首尔麻浦区大兴站附近的一间安静民宿',
    city: '首尔 麻浦区 大兴洞',
    address: '首尔 麻浦区 大兴洞 · 地铁6号线 大兴站 1、2号出口方向',
    customRules: ['入住前如有问题，欢迎随时发邮件联系我。'],
    transport: [
      '机场大巴 6015路 · 仁川机场 T1/T2 → 孔德站下车',
      '地铁6号线 大兴站 1、2号出口（距孔德站一站）',
      '深夜到达时，请从孔德站乘坐出租车',
      '24小时外国人旅游咨询 1330（英语·日语·中文）',
    ],
    food: [
      '京义线林荫路的咖啡店与面包店（步行5分钟）',
      '麻浦烤肉街（麻浦站附近）',
      '广藏市场的绿豆煎饼与刀削面（地铁15分钟）',
      '仁寺洞的寺院素食与拌饭（地铁15分钟）',
    ],
    nearby: [
      '京义线林荫路公园（步行5分钟）',
      '弘大 · 延南洞',
      '清溪川 · 光化门（换乘5号线，10~15分钟）',
      '昌德宫 · 北村韩屋村（地铁10~15分钟）',
    ],
    hostNote: '抵达前有任何问题，欢迎随时发消息给我。希望能帮助你在首尔度过舒适的几天。',
  },
};
