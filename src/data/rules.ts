import {
  CigaretteOff,
  CookingPot,
  Footprints,
  KeyRound,
  PawPrint,
  PartyPopper,
  Recycle,
  Thermometer,
  Volume2,
  WashingMachine,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { Lang } from '../types';

export interface RuleText {
  title: string;
  desc: string;
}

export interface RuleDef {
  id: string;
  icon: LucideIcon;
  text: Record<Lang, RuleText>;
}

/** 호스트가 체크박스로 고르는 표준 하우스 룰 — 4개국어로 완역되어 있다. */
export const HOUSE_RULES: RuleDef[] = [
  {
    id: 'no_smoking',
    icon: CigaretteOff,
    text: {
      ko: { title: '금연', desc: '건물 안에서는 흡연할 수 없습니다. 흡연은 출입구 밖에서 부탁드립니다.' },
      en: { title: 'No smoking', desc: 'Smoking is not allowed inside the building. Please smoke outside the entrance.' },
      ja: { title: '禁煙', desc: '館内は禁煙です。喫煙は入口の外でお願いします。' },
      zh: { title: '禁止吸烟', desc: '楼内禁止吸烟，请到入口外吸烟。' },
    },
  },
  {
    id: 'quiet',
    icon: Volume2,
    text: {
      ko: { title: '정숙 (22:00–08:00)', desc: '밤 10시부터 아침 8시까지는 이웃을 위해 조용히 해 주세요.' },
      en: { title: 'Quiet hours (10 pm–8 am)', desc: 'Please keep noise down between 10 pm and 8 am for our neighbours.' },
      ja: { title: '静粛（22:00〜08:00）', desc: '午後10時から午前8時までは、近隣のためにお静かにお願いします。' },
      zh: { title: '安静时间（22:00–08:00）', desc: '晚上10点至早上8点请保持安静，照顾邻里。' },
    },
  },
  {
    id: 'shoes',
    icon: Footprints,
    text: {
      ko: { title: '실내화', desc: '현관에서 신발을 벗고 실내화를 신어 주세요.' },
      en: { title: 'Shoes off indoors', desc: 'Please take off your shoes at the door and use the indoor slippers.' },
      ja: { title: '土足禁止', desc: '玄関で靴を脱ぎ、スリッパをご利用ください。' },
      zh: { title: '室内请脱鞋', desc: '请在门口脱鞋，换上室内拖鞋。' },
    },
  },
  {
    id: 'trash',
    icon: Recycle,
    text: {
      ko: { title: '분리수거', desc: '일반 쓰레기·재활용·음식물 쓰레기를 구분해 버려 주세요.' },
      en: { title: 'Recycling', desc: 'Please separate general waste, recycling and food waste.' },
      ja: { title: 'ゴミの分別', desc: '一般ゴミ・資源ゴミ・生ゴミを分けて捨ててください。' },
      zh: { title: '垃圾分类', desc: '请将普通垃圾、可回收物和厨余垃圾分类投放。' },
    },
  },
  {
    id: 'no_party',
    icon: PartyPopper,
    text: {
      ko: { title: '파티·추가 방문객 금지', desc: '예약한 인원 외에는 숙박할 수 없으며, 파티·모임은 삼가 주세요.' },
      en: { title: 'No parties or extra guests', desc: 'Only registered guests may stay. Please no parties or gatherings.' },
      ja: { title: 'パーティー・宿泊者以外の立入禁止', desc: '予約者以外の宿泊やパーティー・集まりはご遠慮ください。' },
      zh: { title: '禁止聚会和留宿他人', desc: '仅限预订客人入住，请勿举办聚会或带他人留宿。' },
    },
  },
  {
    id: 'kitchen',
    icon: CookingPot,
    text: {
      ko: { title: '주방 사용 후 정리', desc: '조리 후 설거지와 정리를 해 주세요. 냄새가 강한 요리는 삼가 주세요.' },
      en: { title: 'Kitchen clean-up', desc: 'Please wash up and tidy the kitchen after cooking. Avoid strong-smelling food.' },
      ja: { title: 'キッチン使用後の片付け', desc: '調理後は洗い物と片付けをお願いします。匂いの強い料理はご遠慮ください。' },
      zh: { title: '使用厨房后请清理', desc: '烹饪后请清洗餐具并整理，避免制作气味浓烈的食物。' },
    },
  },
  {
    id: 'laundry',
    icon: WashingMachine,
    text: {
      ko: { title: '세탁기 사용 시간 (08:00–22:00)', desc: '세탁기와 건조기는 낮 시간대에만 사용해 주세요.' },
      en: { title: 'Laundry hours (8 am–10 pm)', desc: 'Please use the washer and dryer during the day only.' },
      ja: { title: '洗濯機の使用時間（08:00〜22:00）', desc: '洗濯機・乾燥機は日中の時間帯にご利用ください。' },
      zh: { title: '洗衣机使用时间（08:00–22:00）', desc: '请在白天使用洗衣机和烘干机。' },
    },
  },
  {
    id: 'boiler',
    icon: Thermometer,
    text: {
      ko: { title: '보일러·에어컨', desc: '외출 시에는 보일러와 에어컨을 꺼 주세요. 실내 온도는 적정하게 유지해 주세요.' },
      en: { title: 'Heating & air conditioning', desc: 'Please switch off the heating and AC when you go out.' },
      ja: { title: '暖房・冷房', desc: '外出時は暖房・冷房を切ってください。室温は適温でお願いします。' },
      zh: { title: '暖气与空调', desc: '外出时请关闭暖气与空调，保持适宜室温。' },
    },
  },
  {
    id: 'pets',
    icon: PawPrint,
    text: {
      ko: { title: '반려동물 동반 불가', desc: '알레르기와 안전을 위해 반려동물은 함께 숙박할 수 없습니다.' },
      en: { title: 'No pets', desc: 'For allergy and safety reasons, pets cannot stay with you.' },
      ja: { title: 'ペット不可', desc: 'アレルギー・安全のため、ペットの同伴はご遠慮ください。' },
      zh: { title: '禁止携带宠物', desc: '出于过敏与安全考虑，请勿携带宠物入住。' },
    },
  },
  {
    id: 'key',
    icon: KeyRound,
    text: {
      ko: { title: '체크아웃 시 키 반납', desc: '나가실 때 문을 잠그고 키를 지정된 곳에 두고 가 주세요.' },
      en: { title: 'Return the key at check-out', desc: 'Please lock the door and leave the key where instructed.' },
      ja: { title: 'チェックアウト時に鍵を返却', desc: 'お出かけの際は施錠し、鍵は指定の場所にお戻しください。' },
      zh: { title: '退房时归还钥匙', desc: '离开时请锁好门，并将钥匙放回指定位置。' },
    },
  },
];

export const ruleById = (id: string): RuleDef | undefined => HOUSE_RULES.find((r) => r.id === id);
