import { useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronDown,
  Globe2,
  Languages,
  Link2,
  Mail,
  QrCode,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sparkles,
  X,
  Zap,
} from 'lucide-react';
import type { Lang } from '../types';
import { NAKWON_SAMPLE } from '../data/sample';
import { GuideView } from './GuideView';
import { LangSwitch } from './LangSwitch';
import { cx } from '../lib/utils';

const BUSINESS = {
  name: '보세전문컨설팅215호',
  ceo: '이고흔',
  regNo: '715-04-02210',
  mailOrder: '2026-고양덕양구-2077',
  address: '경기도 고양시 덕양구 꽃마을로 34, 2층 15호',
  email: 'leegoheun9@gmail.com',
};

interface Copy {
  nav: { sample: string; how: string; pricing: string; cta: string };
  hero: {
    badge: string;
    titleA: string;
    titleB: string;
    sub: string;
    primary: string;
    secondary: string;
    note: string;
    mockLabel: string;
  };
  pains: { title: string; sub: string; items: string[]; answer: string };
  features: { title: string; sub: string; items: { title: string; desc: string }[] };
  how: { title: string; sub: string; steps: { title: string; desc: string }[] };
  sampleBand: { eyebrow: string; title: string; desc: string; cta: string; facts: { k: string; v: string }[] };
  supplies: { eyebrow: string; title: string; desc: string; cta: string; note: string };
  pricing: {
    title: string;
    sub: string;
    free: { name: string; price: string; unit: string; features: string[]; cta: string };
    pro: { name: string; price: string; unit: string; alt: string; features: string[]; cta: string; tag: string };
    footnote: string;
  };
  faq: { title: string; items: { q: string; a: string }[] };
  finalCta: { title: string; sub: string; cta: string };
  footer: { product: string; legal: string; terms: string; privacy: string; operator: string };
  terms: { title: string; body: string[] };
  privacy: { title: string; body: string[] };
}

const COPY: Record<'ko' | 'en', Copy> = {
  ko: {
    nav: { sample: '샘플 보기', how: '사용 방법', pricing: '요금제', cta: '무료로 만들기' },
    hero: {
      badge: '외국인 게스트 응대, 이제 3분',
      titleA: '3분 만에 만드는',
      titleB: '외국인 게스트\n다국어 가이드북',
      sub: '체크인 시간, 와이파이, 하우스 룰, 공항버스까지 — 한국어·English·日本語·中文·Español·العربية까지 15개국어로 한 번에. 폴란드어·힌디어 같은 다른 언어는 AI가 번역하고, 객실에 붙일 QR 포스터도 함께 만들어 드립니다.',
      primary: '가이드북 만들기',
      secondary: '실제 샘플: 서울 마포 낙원하우스 보기',
      note: '카드 등록 없이 · 설치 없이 브라우저에서 · 입력값은 서버에 저장되지 않습니다',
      mockLabel: '미리보기 · 낙원하우스 샘플',
    },
    pains: {
      title: '새벽 두 시, 게스트가 다시 묻는 것들',
      sub: '같은 답장을 언어마다 다시 쓰지 마세요.',
      items: [
        '와이파이 비밀번호가 뭐예요?',
        '체크인은 몇 시부터 가능해요?',
        '짐을 맡길 수 있을까요?',
        '공항 가는 버스는 어디서 타요?',
      ],
      answer: '이제 링크 하나와 객실 QR 한 장으로 끝납니다.',
    },
    features: {
      title: '호스트에게 필요한 것만 담았습니다',
      sub: '예약 관리 앱을 또 배우지 않아도 됩니다. 입력하고, 링크를 보내고, QR을 붙이면 끝.',
      items: [
        {
          title: '15개국어 + AI 번역',
          desc: '한국어·English·日本語·中文·繁體·Español·Français·Deutsch·Italiano·Português·ไทย·Tiếng Việt·Bahasa Indonesia·Русский·العربية 15개국어는 화면 문구와 표준 하우스 룰 10종까지 완역. 폴란드어·힌디어·튀르키예어 등 그 밖의 언어는 AI가 번역합니다.',
        },
        {
          title: '실시간 모바일 미리보기',
          desc: '입력하는 순간 게스트가 보게 될 화면이 그대로 바뀝니다. 저장 버튼을 누를 필요가 없습니다.',
        },
        {
          title: '링크 하나로 공유',
          desc: '에어비앤비 메시지, 카카오톡, 왓츠앱 어디에든 붙여 넣으면 게스트가 바로 엽니다.',
        },
        {
          title: '객실용 QR 포스터',
          desc: '실제 QR을 만들어 PNG로 내려받고 인쇄하거나 PDF로 저장할 수 있습니다. A4 한 장.',
        },
        {
          title: '서버에 남지 않는 정보',
          desc: '가이드는 링크 안에 압축되어 담깁니다. 회원가입도, 데이터베이스도 없습니다.',
        },
        {
          title: '와이파이 원터치 복사',
          desc: '게스트가 비밀번호를 손으로 치다 틀리는 일이 없습니다. 눌러서 복사하면 끝.',
        },
      ],
    },
    how: {
      title: '세 단계면 충분합니다',
      sub: '가입 없이 지금 바로 시작할 수 있습니다.',
      steps: [
        { title: '숙소 정보 입력', desc: '숙소명, 체크인·아웃, 와이파이, 하우스 룰을 체크하고 주변 안내를 적습니다.' },
        { title: '링크 복사', desc: '완성된 가이드 링크를 예약 확정 메시지에 붙입니다. 게스트 폰 언어로 15개국어까지 열립니다.' },
        { title: 'QR 포스터 부착', desc: 'PNG를 내려받아 인쇄해 객실에 붙입니다. 게스트가 찍으면 가이드가 열립니다.' },
      ],
    },
    sampleBand: {
      eyebrow: '실제로 만들어 본 예시',
      title: '서울 마포 낙원하우스 가이드북',
      desc: '체크인 16:00 / 체크아웃 11:00, 대흥역 6호선 1·2번 출구, 공항리무진 6015번, 24시간 관광안내 1330까지 — 실제 운영 정보로 만든 15개국어 가이드입니다.',
      cta: '샘플 가이드북 열기',
      facts: [
        { k: '숙소', v: '낙원하우스' },
        { k: '위치', v: '마포구 대흥동' },
        { k: '언어', v: '15개국어' },
        { k: 'QR', v: '객실 부착용' },
      ],
    },
    supplies: {
      eyebrow: '호스트 비품',
      title: '운영 비품도 한곳에서',
      desc: '수건·침구·소모품처럼 숙소 운영에 자주 필요한 비품을 모아 뒀습니다. 가이드북 만들다가 바로 확인하세요.',
      cta: '호스트 비품 보러 가기',
      note: '쿠팡 파트너스 링크가 포함되어 있어 구매 시 일정액의 수수료를 제공받을 수 있습니다.',
    },
    pricing: {
      title: '요금제',
      sub: '지금은 무료 베타입니다. 카드 등록도, 결제도 없습니다.',
      free: {
        name: 'Free',
        price: '0원',
        unit: '베타 기간 무료',
        features: [
          '가이드북 만들기 — 베타 기간 무제한',
          '15개국어 전환 + AI 번역',
          '표준 하우스 룰 10종',
          '공유 링크',
          'QR 포스터 PNG · 인쇄',
        ],
        cta: '지금 만들기',
      },
      pro: {
        name: 'Pro',
        price: '월 4,900원',
        unit: '또는 연 29,000원',
        alt: '출시 예정',
        features: [
          '가이드북 여러 개 관리',
          '가이드 상단 로고 제거',
          '숙소 사진 갤러리',
          '예약 전 자동 안내 문구',
        ],
        cta: '사전 출시 알림 신청',
        tag: '준비 중 · 결제 없음',
      },
      footnote: 'Pro는 아직 판매하지 않습니다. 결제 버튼을 눌러도 결제되지 않으며, 알림 신청만 접수됩니다.',
    },
    faq: {
      title: '자주 묻는 질문',
      items: [
        {
          q: '정말 무료인가요? 카드 정보를 넣어야 하나요?',
          a: '무료입니다. 카드 정보를 받지 않고, 결제 화면 자체가 없습니다. Pro 요금제는 준비 중이며 지금은 사전 알림만 받습니다.',
        },
        {
          q: '우리 숙소 정보는 어디에 저장되나요?',
          a: '서버 데이터베이스가 없습니다. 입력한 내용은 압축되어 링크 안에 담기고, 그 링크를 가진 사람만 볼 수 있습니다. 이 브라우저에는 작성 중인 초안만 임시로 남습니다.',
        },
        {
          q: '번역은 자동으로 되나요?',
          a: '표준 하우스 룰 10종과 화면 문구는 사람이 번역한 15개국어로 표시됩니다. 호스트가 직접 입력한 소개·주변 안내·한마디는 AI 번역으로 게스트 언어에 맞춰 보여 주고, 같은 내용은 브라우저에 캐시되어 다시 호출되지 않습니다. AI 번역이 꺼져 있으면 입력한 언어 그대로 나옵니다.',
        },
        {
          q: '어디에 붙여서 쓸 수 있나요?',
          a: '공유 링크는 에어비앤비·부킹닷컴 메시지, 카카오톡, 왓츠앱, 체크인 안내 메일에 붙일 수 있습니다. QR 포스터는 A4로 인쇄해 객실 문이나 책상 위에 두면 됩니다.',
        },
      ],
    },
    finalCta: {
      title: '첫 가이드북은 3분이면 됩니다',
      sub: '지금 만든 링크를 다음 게스트에게 그대로 보내 보세요.',
      cta: '무료로 만들기',
    },
    footer: {
      product: 'StayGuide',
      legal: '약관 및 사업자 정보',
      terms: '이용약관',
      privacy: '개인정보처리방침',
      operator: '사업자 정보',
    },
    terms: {
      title: '이용약관',
      body: [
        'StayGuide(이하 "서비스")는 외국인 게스트를 위한 다국어 숙소 가이드북과 QR 포스터를 만들어 주는 무료 웹 도구입니다.',
        '이용자는 본인이 권한을 가진 숙소 정보만 입력해야 하며, 입력한 내용의 정확성과 게스트에게 미치는 영향에 대한 책임은 이용자에게 있습니다.',
        '서비스는 현재 무료 베타로 제공되며, 사전 고지 없이 기능이 바뀌거나 중단될 수 있습니다. 유료 결제는 받지 않습니다.',
        '서비스는 천재지변, 통신 장애 등 통제할 수 없는 사유로 발생한 손해에 대해 책임을 지지 않습니다.',
        `문의: ${BUSINESS.email} · 운영: ${BUSINESS.name} (대표 ${BUSINESS.ceo})`,
      ],
    },
    privacy: {
      title: '개인정보처리방침',
      body: [
        '서비스는 회원가입을 받지 않으며, 이름·전화번호·카드 정보 같은 개인정보를 수집하지 않습니다.',
        '숙소 정보(숙소명, 주소, 연락처, 와이파이 등)는 서버에 저장되지 않고, 이용자의 브라우저에서 압축되어 공유 링크에 포함됩니다. 해당 링크를 가진 사람은 그 내용을 볼 수 있으므로 게스트에게만 전달해 주세요.',
        '작성 중인 초안은 이용자의 브라우저 저장소(localStorage)에만 남으며, 브라우저 기록을 지우면 함께 삭제됩니다.',
        '서비스는 광고·추적 스크립트를 넣지 않으며, 입력값을 제3자에게 판매하거나 제공하지 않습니다.',
        'AI 번역을 켠 경우에만, 호스트가 직접 입력한 소개·주변 안내·한마디 문장이 번역을 위해 Google Gemini API로 전송됩니다. 와이파이 비밀번호·호스트 연락처·주소는 번역 요청에 포함되지 않으며, 번역 결과는 게스트 브라우저에만 캐시됩니다.',
        `개인정보 관련 문의: ${BUSINESS.email}`,
      ],
    },
  },
  en: {
    nav: { sample: 'See a sample', how: 'How it works', pricing: 'Pricing', cta: 'Create free' },
    hero: {
      badge: 'Guest messages, answered in 3 minutes',
      titleA: 'A multilingual guest guidebook',
      titleB: 'for your stay —\nready in 3 minutes',
      sub: 'Check-in time, Wi-Fi, house rules, airport bus: all in 15 languages at once, from Korean to Español and العربية — and AI translation for any other language your guest speaks. Plus a printable QR poster for the room.',
      primary: 'Build my guidebook',
      secondary: 'Real sample: Nakwon House, Mapo, Seoul',
      note: 'No card, no install, works in your browser · nothing is stored on a server',
      mockLabel: 'Preview · Nakwon House sample',
    },
    pains: {
      title: 'The same questions, every night',
      sub: 'Stop answering them in every language, one by one.',
      items: [
        'What is the Wi-Fi password?',
        'What time can I check in?',
        'Can I leave my luggage here?',
        'Where do I catch the airport bus?',
      ],
      answer: 'One link and one QR poster on the wall.',
    },
    features: {
      title: 'Only what a host actually needs',
      sub: 'No new booking app to learn. Type, send a link, stick the QR on the door.',
      items: [
        {
          title: '15 languages + AI translation',
          desc: 'Korean, English, Japanese, Chinese (simplified and traditional), Spanish, French, German, Italian, Portuguese, Thai, Vietnamese, Indonesian, Russian and Arabic — labels and ten standard house rules fully translated. Any other language is translated by AI.',
        },
        {
          title: 'Live mobile preview',
          desc: 'The guest view updates as you type. There is no save button to forget.',
        },
        {
          title: 'Share with one link',
          desc: 'Paste it into an Airbnb message, KakaoTalk or WhatsApp and the guide opens instantly.',
        },
        {
          title: 'Room QR poster',
          desc: 'A real QR code, downloadable as PNG, printable or saved as PDF on a single A4 page.',
        },
        {
          title: 'Nothing kept on a server',
          desc: 'The guide lives compressed inside the link. No account, no database.',
        },
        {
          title: 'One-tap Wi-Fi copy',
          desc: 'Guests never mistype the password again. Tap, copy, connected.',
        },
      ],
    },
    how: {
      title: 'Three steps, no sign-up',
      sub: 'Start right now, without creating an account.',
      steps: [
        { title: 'Fill in your stay', desc: 'Name, check-in and check-out, Wi-Fi, house rules, and a few nearby tips.' },
        { title: 'Copy the link', desc: 'Paste it into your booking confirmation. It opens in the guest’s own language.' },
        { title: 'Put up the QR', desc: 'Download the PNG, print it, and leave it in the room.' },
      ],
    },
    sampleBand: {
      eyebrow: 'A guide we actually built',
      title: 'Nakwon House, Mapo, Seoul',
      desc: 'Check-in 16:00 / check-out 11:00, Daeheung Station exits 1–2 on Line 6, airport limousine 6015, the 24-hour tourist hotline 1330 — a real 15-language guide from real operating details.',
      cta: 'Open the sample guide',
      facts: [
        { k: 'Stay', v: 'Nakwon House' },
        { k: 'Area', v: 'Daeheung-dong' },
        { k: 'Languages', v: '15' },
        { k: 'QR', v: 'For the room' },
      ],
    },
    supplies: {
      eyebrow: 'Host supplies',
      title: 'Stock your stay in one place',
      desc: 'Towels, bedding and everyday consumables hosts reorder often — gathered in one list while you build your guidebook.',
      cta: 'Browse host supplies',
      note: 'Includes Coupang Partners affiliate links; a commission may be earned on purchases.',
    },
    pricing: {
      title: 'Pricing',
      sub: 'Free while in beta. No card, no charge.',
      free: {
        name: 'Free',
        price: '₩0',
        unit: 'free during beta',
        features: [
          'Unlimited guidebooks during beta',
          '15 languages + AI translation',
          'Ten standard house rules',
          'Share link',
          'QR poster PNG and print',
        ],
        cta: 'Create now',
      },
      pro: {
        name: 'Pro',
        price: '₩4,900 / month',
        unit: 'or ₩29,000 / year',
        alt: 'Coming soon',
        features: [
          'Manage multiple guidebooks',
          'Remove the StayGuide logo',
          'Photo gallery for your stay',
          'Pre-arrival message template',
        ],
        cta: 'Notify me at launch',
        tag: 'In preparation · no payment',
      },
      footnote: 'Pro is not on sale yet. Nothing is charged; the button only sends a launch-notification request.',
    },
    faq: {
      title: 'Questions',
      items: [
        {
          q: 'Is it really free? Do I need a card?',
          a: 'Yes, free. We never ask for card details and there is no checkout screen. Pro is in preparation and only collects launch notifications.',
        },
        {
          q: 'Where is my guesthouse information stored?',
          a: 'There is no server database. What you type is compressed into the link itself, readable only by whoever holds it. Your browser keeps just a local draft while you edit.',
        },
        {
          q: 'Is the translation automatic?',
          a: 'The ten standard house rules and all interface text are human-translated into four languages. Free-text nearby tips appear exactly as you typed them.',
        },
        {
          q: 'Where can I use it?',
          a: 'Paste the link into Airbnb or Booking.com messages, KakaoTalk, WhatsApp or your check-in email. Print the QR poster on A4 and leave it in the room.',
        },
      ],
    },
    finalCta: {
      title: 'Your first guidebook takes 3 minutes',
      sub: 'Build it now and send the link to your next guest.',
      cta: 'Create free',
    },
    footer: {
      product: 'StayGuide',
      legal: 'Terms & business info',
      terms: 'Terms of service',
      privacy: 'Privacy policy',
      operator: 'Business information',
    },
    terms: {
      title: 'Terms of service',
      body: [
        'StayGuide is a free web tool that builds multilingual guest guidebooks and QR posters for short-term stays.',
        'You may only enter information about a property you are authorised to represent. You are responsible for the accuracy of what you publish to guests.',
        'The service is provided as a free beta and may change or stop without notice. No payments are collected.',
        'The service is not liable for losses caused by events beyond its control, such as outages or natural disasters.',
        `Contact: ${BUSINESS.email} · Operated by ${BUSINESS.name} (CEO ${BUSINESS.ceo})`,
      ],
    },
    privacy: {
      title: 'Privacy policy',
      body: [
        'There is no sign-up and we do not collect names, phone numbers or card details.',
        'Stay information (name, address, contact, Wi-Fi) is never stored on a server: it is compressed in your browser into the share link. Anyone holding that link can read it, so share it only with your guests.',
        'Your draft stays in your browser local storage and disappears when you clear your browser data.',
        'No advertising or tracking scripts are used, and your input is never sold or shared with third parties.',
        `Privacy contact: ${BUSINESS.email}`,
      ],
    },
  },
};

const FEATURE_ICONS = [Languages, Smartphone, Link2, QrCode, ShieldCheck, Zap];

interface LandingProps {
  onNavigate: (hash: string) => void;
}

export function Landing({ onNavigate }: LandingProps) {
  const [lang, setLang] = useState<'ko' | 'en'>('ko');
  const [legal, setLegal] = useState<'terms' | 'privacy' | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const c = COPY[lang];
  const sampleLang: Lang = lang === 'ko' ? 'ko' : 'en';

  const mailto = (subject: string) =>
    `mailto:${BUSINESS.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
      'StayGuide Pro 사전 출시 알림을 신청합니다.\n\n운영 숙소: \n연락처: ',
    )}`;

  return (
    <div className="min-h-screen bg-sand-50">
      {/* nav */}
      <header className="sticky top-0 z-30 border-b border-ink-100/70 bg-sand-50/85 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
          <button type="button" onClick={() => onNavigate('#/')} className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-ink-900 font-display text-sm font-bold text-clay-400">
              S
            </span>
            <span className="font-display text-[17px] font-semibold tracking-tight text-ink-900">StayGuide</span>
          </button>
          <nav className="hidden items-center gap-7 text-[13px] font-medium text-ink-500 md:flex">
            <a href="#sample" className="transition-colors hover:text-ink-900">
              {c.nav.sample}
            </a>
            <a href="#how" className="transition-colors hover:text-ink-900">
              {c.nav.how}
            </a>
            <a href="#pricing" className="transition-colors hover:text-ink-900">
              {c.nav.pricing}
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <LangSwitch value={lang} onChange={(l) => setLang(l === 'en' ? 'en' : 'ko')} />
            <button
              type="button"
              onClick={() => onNavigate('#/create')}
              className="hidden items-center gap-1 rounded-lg bg-ink-900 px-3.5 py-2 text-[12.5px] font-semibold text-sand-50 transition-colors hover:bg-ink-700 sm:inline-flex"
            >
              {c.nav.cta} <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </header>

      {/* hero */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-[520px] opacity-70"
          style={{
            backgroundImage:
              'radial-gradient(60% 60% at 78% 10%, rgba(31,122,108,0.14), transparent 70%), radial-gradient(50% 50% at 8% 0%, rgba(210,104,63,0.16), transparent 70%)',
          }}
        />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 pb-16 pt-12 lg:grid-cols-[1.05fr_0.95fr] lg:pb-24 lg:pt-20">
          <div className="animate-rise">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-clay-100 bg-white px-3 py-1.5 text-[11.5px] font-medium text-clay-600">
              <Sparkles className="h-3.5 w-3.5" /> {c.hero.badge}
            </span>
            <h1 className="mt-5 font-display text-[38px] leading-[1.12] tracking-tight text-ink-900 sm:text-[52px]">
              <span className="block text-ink-700">{c.hero.titleA}</span>
              <span className="mt-1 block whitespace-pre-line">{c.hero.titleB}</span>
            </h1>
            <p className="mt-5 max-w-xl text-[14.5px] leading-relaxed text-ink-500">{c.hero.sub}</p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={() => onNavigate('#/create')}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-clay-500 px-5 py-3.5 text-sm font-semibold text-white shadow-card transition-colors hover:bg-clay-600"
              >
                {c.hero.primary} <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('#/sample')}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-ink-100 bg-white px-5 py-3.5 text-sm font-semibold text-ink-700 transition-colors hover:border-ink-300"
              >
                <Globe2 className="h-4 w-4 text-teal-600" /> {c.hero.secondary}
              </button>
            </div>
            <p className="mt-4 flex items-center gap-1.5 text-[11.5px] text-ink-300">
              <Check className="h-3.5 w-3.5 text-teal-600" /> {c.hero.note}
            </p>
          </div>

          {/* phone mock */}
          <div className="relative mx-auto w-full max-w-[340px]">
            <div
              aria-hidden
              className="absolute -inset-8 rounded-[56px] bg-gradient-to-br from-teal-500/10 via-clay-100/60 to-sand-200 blur-2xl"
            />
            <div className="relative rounded-[40px] border-[9px] border-ink-900 bg-ink-900 shadow-phone">
              <div className="relative">
                <div className="pointer-events-none absolute left-1/2 top-2 z-10 h-1.5 w-16 -translate-x-1/2 rounded-full bg-white/25" />
                <div className="no-scrollbar max-h-[560px] overflow-y-auto rounded-[31px] bg-sand-100">
                  <GuideView
                    data={NAKWON_SAMPLE[sampleLang]}
                    lang={sampleLang}
                    className="rounded-none border-0 shadow-none"
                  />
                </div>
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 rounded-b-[31px] bg-gradient-to-t from-sand-100 via-sand-100/80 to-transparent" />
              </div>
            </div>
            <div className="mt-3 text-center text-[11px] text-ink-300">{c.hero.mockLabel}</div>
          </div>
        </div>
      </section>

      {/* pains */}
      <section className="border-y border-ink-100 bg-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 lg:grid-cols-[0.9fr_1.1fr] lg:py-16">
          <div>
            <h2 className="font-display text-[26px] leading-snug tracking-tight text-ink-900 sm:text-[30px]">
              {c.pains.title}
            </h2>
            <p className="mt-3 text-[13.5px] leading-relaxed text-ink-500">{c.pains.sub}</p>
            <p className="mt-6 inline-flex items-center gap-2 rounded-xl bg-sand-100 px-4 py-3 text-[13px] font-medium text-ink-700">
              <Check className="h-4 w-4 text-teal-600" /> {c.pains.answer}
            </p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {c.pains.items.map((item, i) => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-2xl border border-ink-100 bg-sand-50 px-4 py-4"
              >
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-ink-900 font-mono text-[10px] text-sand-50">
                  {i + 1}
                </span>
                <span className="text-[13px] leading-relaxed text-ink-700">&ldquo;{item}&rdquo;</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* features */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="max-w-2xl">
          <h2 className="font-display text-[26px] leading-snug tracking-tight text-ink-900 sm:text-[32px]">
            {c.features.title}
          </h2>
          <p className="mt-3 text-[13.5px] leading-relaxed text-ink-500">{c.features.sub}</p>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {c.features.items.map((item, i) => {
            const Icon = FEATURE_ICONS[i % FEATURE_ICONS.length];
            return (
              <div
                key={item.title}
                className="group rounded-2xl border border-ink-100 bg-white p-5 transition-shadow hover:shadow-card"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sand-100 text-ink-900 transition-colors group-hover:bg-teal-600 group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-[14.5px] font-semibold text-ink-900">{item.title}</h3>
                <p className="mt-2 text-[12.5px] leading-relaxed text-ink-500">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* how it works */}
      <section id="how" className="border-y border-ink-100 bg-ink-900 text-sand-50">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-[26px] leading-snug tracking-tight text-white sm:text-[32px]">
                {c.how.title}
              </h2>
              <p className="mt-2 text-[13.5px] text-sand-200/70">{c.how.sub}</p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('#/create')}
              className="inline-flex items-center gap-1.5 rounded-lg bg-sand-50 px-4 py-2.5 text-[12.5px] font-semibold text-ink-900 transition-colors hover:bg-white"
            >
              {c.nav.cta} <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {c.how.steps.map((step, i) => (
              <div key={step.title} className="relative rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-[11px] tracking-[0.15em] text-clay-400">0{i + 1}</span>
                  <span className="h-px flex-1 bg-white/10" />
                </div>
                <h3 className="mt-4 text-[15px] font-semibold text-white">{step.title}</h3>
                <p className="mt-2 text-[12.5px] leading-relaxed text-sand-200/70">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* sample band */}
      <section id="sample" className="mx-auto max-w-6xl px-4 py-16">
        <div className="overflow-hidden rounded-3xl border border-ink-100 bg-white shadow-card">
          <div className="grid items-center gap-8 p-6 sm:p-10 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-clay-500">
                {c.sampleBand.eyebrow}
              </span>
              <h2 className="mt-3 font-display text-[26px] leading-snug tracking-tight text-ink-900 sm:text-[30px]">
                {c.sampleBand.title}
              </h2>
              <p className="mt-3 text-[13.5px] leading-relaxed text-ink-500">{c.sampleBand.desc}</p>
              <button
                type="button"
                onClick={() => onNavigate('#/sample')}
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-teal-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-teal-700"
              >
                {c.sampleBand.cta} <ArrowRight className="h-4 w-4" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-ink-100">
              {c.sampleBand.facts.map((f) => (
                <div key={f.k} className="bg-sand-50 px-4 py-5">
                  <div className="text-[10.5px] uppercase tracking-[0.12em] text-ink-300">{f.k}</div>
                  <div className="mt-1 text-[14px] font-semibold text-ink-900">{f.v}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* host supplies */}
      <section id="supplies" className="mx-auto max-w-6xl px-4 pb-16">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-ink-100 bg-sand-100 p-6 sm:p-10 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.15em] text-clay-500">
              <ShoppingBag className="h-3.5 w-3.5" /> {c.supplies.eyebrow}
            </span>
            <h2 className="mt-3 font-display text-[26px] leading-snug tracking-tight text-ink-900 sm:text-[30px]">
              {c.supplies.title}
            </h2>
            <p className="mt-3 text-[13.5px] leading-relaxed text-ink-500">{c.supplies.desc}</p>
            <p className="mt-2 text-[11.5px] leading-relaxed text-ink-300">{c.supplies.note}</p>
          </div>
          <a
            href="https://nakwon-house.vercel.app/supplies"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-ink-900 px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-ink-700"
          >
            {c.supplies.cta} <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </section>

      {/* pricing */}
      <section id="pricing" className="border-y border-ink-100 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <div className="max-w-2xl">
            <h2 className="font-display text-[26px] leading-snug tracking-tight text-ink-900 sm:text-[32px]">
              {c.pricing.title}
            </h2>
            <p className="mt-3 text-[13.5px] leading-relaxed text-ink-500">{c.pricing.sub}</p>
          </div>

          <div className="mt-10 grid gap-4 lg:grid-cols-2">
            <div className="rounded-3xl border border-ink-100 bg-sand-50 p-6">
              <div className="flex items-baseline justify-between">
                <h3 className="text-[15px] font-semibold text-ink-900">{c.pricing.free.name}</h3>
                <span className="rounded-full bg-teal-600/10 px-2.5 py-1 text-[10.5px] font-semibold text-teal-700">
                  {c.pricing.free.unit}
                </span>
              </div>
              <div className="mt-4 font-display text-[34px] tracking-tight text-ink-900">{c.pricing.free.price}</div>
              <ul className="mt-5 space-y-2.5">
                {c.pricing.free.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-[13px] text-ink-700">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" /> {f}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => onNavigate('#/create')}
                className="mt-6 w-full rounded-xl bg-ink-900 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-ink-700"
              >
                {c.pricing.free.cta}
              </button>
            </div>

            <div className="relative rounded-3xl border border-ink-900 bg-ink-900 p-6 text-sand-50">
              <span className="absolute right-5 top-5 rounded-full bg-clay-500/20 px-2.5 py-1 text-[10.5px] font-semibold text-clay-100">
                {c.pricing.pro.tag}
              </span>
              <h3 className="text-[15px] font-semibold text-white">{c.pricing.pro.name}</h3>
              <div className="mt-4 font-display text-[34px] tracking-tight text-white">{c.pricing.pro.price}</div>
              <div className="mt-1 text-[12px] text-sand-200/60">
                {c.pricing.pro.unit} · {c.pricing.pro.alt}
              </div>
              <ul className="mt-5 space-y-2.5">
                {c.pricing.pro.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-[13px] text-sand-100/90">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-clay-400" /> {f}
                  </li>
                ))}
              </ul>
              <a
                href={mailto('StayGuide Pro 사전 출시 알림 신청')}
                className="mt-6 flex w-full items-center justify-center gap-1.5 rounded-xl border border-white/20 bg-white/[0.06] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                <Mail className="h-4 w-4" /> {c.pricing.pro.cta}
              </a>
            </div>
          </div>
          <p className="mt-4 text-[11.5px] leading-relaxed text-ink-300">{c.pricing.footnote}</p>
        </div>
      </section>

      {/* faq */}
      <section className="mx-auto max-w-4xl px-4 py-16">
        <h2 className="font-display text-[26px] leading-snug tracking-tight text-ink-900 sm:text-[30px]">
          {c.faq.title}
        </h2>
        <div className="mt-8 divide-y divide-ink-100 border-y border-ink-100">
          {c.faq.items.map((item, i) => {
            const open = openFaq === i;
            return (
              <div key={item.q}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(open ? null : i)}
                  className="flex w-full items-center justify-between gap-4 py-4 text-left"
                  aria-expanded={open}
                >
                  <span className="text-[14px] font-medium text-ink-900">{item.q}</span>
                  <ChevronDown
                    className={cx('h-4 w-4 shrink-0 text-ink-300 transition-transform', open && 'rotate-180')}
                  />
                </button>
                {open && <p className="pb-5 pr-8 text-[13px] leading-relaxed text-ink-500">{item.a}</p>}
              </div>
            );
          })}
        </div>
      </section>

      {/* final cta */}
      <section className="px-4 pb-20">
        <div className="mx-auto max-w-5xl overflow-hidden rounded-3xl bg-clay-500 px-6 py-12 text-center text-white sm:px-12">
          <h2 className="font-display text-[26px] leading-snug tracking-tight sm:text-[32px]">{c.finalCta.title}</h2>
          <p className="mx-auto mt-3 max-w-xl text-[13.5px] text-white/85">{c.finalCta.sub}</p>
          <button
            type="button"
            onClick={() => onNavigate('#/create')}
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-ink-900 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-ink-700"
          >
            {c.finalCta.cta} <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>

      {/* footer */}
      <footer className="border-t border-ink-100 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-10">
          <div className="flex flex-wrap items-start justify-between gap-8">
            <div>
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-md bg-ink-900 font-display text-[12px] font-bold text-clay-400">
                  S
                </span>
                <span className="font-display text-[15px] font-semibold text-ink-900">StayGuide</span>
              </div>
              <p className="mt-2 max-w-xs text-[11.5px] leading-relaxed text-ink-300">
                {lang === 'ko'
                  ? '외국인 민박·에어비앤비 호스트를 위한 15개국어 게스트 가이드북 생성기'
                  : 'A 15-language guest guidebook generator for Airbnb and guesthouse hosts'}
              </p>
            </div>
            <div className="text-[11.5px] leading-relaxed text-ink-500">
              <div className="mb-2 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-ink-300">
                {c.footer.operator}
              </div>
              <div>
                {BUSINESS.name} · {lang === 'ko' ? '대표' : 'CEO'} {BUSINESS.ceo}
              </div>
              <div>
                {lang === 'ko' ? '사업자등록번호' : 'Business reg. no.'} {BUSINESS.regNo}
              </div>
              <div>
                {lang === 'ko' ? '통신판매업신고' : 'Mail-order licence'} {BUSINESS.mailOrder}
              </div>
              <div>{BUSINESS.address}</div>
              <div>
                {lang === 'ko' ? '문의' : 'Contact'}{' '}
                <a className="underline-offset-2 hover:underline" href={`mailto:${BUSINESS.email}`}>
                  {BUSINESS.email}
                </a>
              </div>
            </div>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-ink-100 pt-5 text-[11.5px] text-ink-500">
            <button type="button" onClick={() => setLegal('terms')} className="hover:text-ink-900">
              {c.footer.terms}
            </button>
            <button type="button" onClick={() => setLegal('privacy')} className="hover:text-ink-900">
              {c.footer.privacy}
            </button>
            <span className="ml-auto text-ink-300">© 2026 {BUSINESS.name}. All rights reserved.</span>
          </div>
        </div>
      </footer>

      {legal && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-ink-900/70 p-4 backdrop-blur-sm sm:items-center"
          role="dialog"
          aria-modal="true"
        >
          <div className="my-auto w-full max-w-2xl overflow-hidden rounded-3xl bg-white shadow-phone">
            <div className="flex items-center justify-between border-b border-ink-100 px-5 py-4">
              <h2 className="text-sm font-semibold text-ink-900">
                {legal === 'terms' ? c.terms.title : c.privacy.title}
              </h2>
              <button
                type="button"
                onClick={() => setLegal(null)}
                className="rounded-full p-2 text-ink-500 hover:bg-ink-50 hover:text-ink-900"
                aria-label="닫기"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="max-h-[70vh] space-y-3 overflow-y-auto px-5 py-5 text-[12.5px] leading-relaxed text-ink-500">
              {(legal === 'terms' ? c.terms.body : c.privacy.body).map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
              <div className="mt-4 border-t border-ink-100 pt-3 text-[11.5px] text-ink-300">
                {BUSINESS.name} · {lang === 'ko' ? '대표' : 'CEO'} {BUSINESS.ceo} · {BUSINESS.regNo} ·{' '}
                {BUSINESS.address}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
