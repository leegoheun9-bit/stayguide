import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  ChevronRight,
  Copy,
  Eye,
  EyeOff,
  Link2,
  Plus,
  QrCode,
  RotateCcw,
  Sparkles,
  X,
} from 'lucide-react';
import type { GuideData } from '../types';
import { applyGuideText, emptyGuide } from '../types';
import { HOUSE_RULES } from '../data/rules';
import { normalize, shareUrl } from '../lib/codec';
import { copyText, cx } from '../lib/utils';
import { GuideView } from './GuideView';
import { LangPicker } from './LangPicker';
import { QrPoster } from './QrPoster';
import { useLocalization } from '../lib/translate';
import { langName } from '../i18n/catalog';

const DRAFT_KEY = 'stayguide:draft:v1';

function loadDraft(): GuideData {
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    if (!raw) return emptyGuide();
    return normalize(JSON.parse(raw) as Partial<GuideData>);
  } catch {
    return emptyGuide();
  }
}

function initialGuide(): GuideData {
  try {
    const seed = sessionStorage.getItem('stayguide:seed');
    if (seed) {
      sessionStorage.removeItem('stayguide:seed');
      return normalize(JSON.parse(seed) as Partial<GuideData>);
    }
  } catch {
    // ignore and fall back to the saved draft
  }
  return loadDraft();
}

const fieldClass =
  'w-full rounded-xl border border-ink-100 bg-white px-3.5 py-2.5 text-sm text-ink-900 placeholder:text-ink-300 transition-colors focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/15';

function FieldLabel({ children, hint }: { children: React.ReactNode; hint?: string }) {
  return (
    <div className="mb-1.5 flex items-baseline justify-between gap-2">
      <label className="text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-300">{children}</label>
      {hint && <span className="text-[10.5px] text-ink-300">{hint}</span>}
    </div>
  );
}

function FormSection({
  index,
  title,
  desc,
  children,
}: {
  index: string;
  title: string;
  desc?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-ink-100 bg-white p-5 shadow-[0_1px_2px_rgba(16,27,38,0.04)]">
      <div className="flex items-baseline gap-2">
        <span className="font-mono text-[10px] tracking-[0.14em] text-clay-500">{index}</span>
        <h2 className="text-[13px] font-semibold uppercase tracking-[0.1em] text-ink-700">{title}</h2>
      </div>
      {desc && <p className="mt-1.5 text-[12px] leading-relaxed text-ink-500">{desc}</p>}
      <div className="mt-4 space-y-4">{children}</div>
    </section>
  );
}

function MultiLineField({
  label,
  hint,
  placeholder,
  lines,
  onChange,
}: {
  label: string;
  hint: string;
  placeholder: string;
  lines: string[];
  onChange: (lines: string[]) => void;
}) {
  const [text, setText] = useState(lines.join('\n'));
  return (
    <div>
      <FieldLabel hint={hint}>{label}</FieldLabel>
      <textarea
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          onChange(
            e.target.value
              .split('\n')
              .map((s) => s.trim())
              .filter(Boolean),
          );
        }}
        rows={Math.min(9, Math.max(3, text.split('\n').length + 1))}
        placeholder={placeholder}
        className={cx(fieldClass, 'resize-y leading-relaxed')}
      />
      <p className="mt-1 text-[10.5px] text-ink-300">{lines.length}개 항목</p>
    </div>
  );
}

interface GeneratorProps {
  onNavigate: (hash: string) => void;
}

export function Generator({ onNavigate }: GeneratorProps) {
  const [data, setData] = useState<GuideData>(initialGuide);
  const [lang, setLang] = useState<string>('ko');
  const [formKey, setFormKey] = useState(0);
  const [showPw, setShowPw] = useState(false);
  const [showQr, setShowQr] = useState(false);
  const [copied, setCopied] = useState(false);
  const [customRule, setCustomRule] = useState('');
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(data));
    } catch {
      // private mode etc. — the editor still works without a saved draft
    }
  }, [data]);

  const notify = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(null), 2400);
  };

  const set = <K extends keyof GuideData>(key: K, value: GuideData[K]) =>
    setData((d) => ({ ...d, [key]: value }));

  const toggleRule = (id: string) =>
    setData((d) => ({
      ...d,
      rules: d.rules.includes(id) ? d.rules.filter((r) => r !== id) : [...d.rules, id],
    }));

  const addCustomRule = () => {
    const value = customRule.trim();
    if (!value) return;
    setData((d) => ({ ...d, customRules: [...d.customRules, value].slice(0, 10) }));
    setCustomRule('');
  };

  const preview = useLocalization(data, lang, { auto: false });
  const previewData = applyGuideText(data, preview.text);

  const completion = useMemo(() => {
    const checks = [
      Boolean(data.name.trim()),
      Boolean(data.city.trim() || data.address.trim()),
      Boolean(data.contact.trim()),
      Boolean(data.wifiName.trim()),
      data.rules.length + data.customRules.length > 0,
      data.transport.length > 0,
      data.food.length + data.nearby.length > 0,
    ];
    return Math.round((checks.filter(Boolean).length / checks.length) * 100);
  }, [data]);

  const requireName = (): boolean => {
    if (!data.name.trim()) {
      notify('숙소명을 먼저 입력해 주세요.');
      return false;
    }
    return true;
  };

  const copyLink = async () => {
    if (!requireName()) return;
    const url = shareUrl(normalize(data));
    const ok = await copyText(url);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
      notify('가이드 링크를 복사했습니다. 게스트에게 그대로 보내세요.');
    } else {
      notify('복사가 막혔습니다. QR 포스터 창에서 링크를 길게 눌러 복사해 주세요.');
    }
  };

  const reset = () => {
    if (!window.confirm('입력한 내용을 모두 지우고 처음부터 다시 시작할까요?')) return;
    setData(emptyGuide());
    setFormKey((k) => k + 1);
    try {
      localStorage.removeItem(DRAFT_KEY);
    } catch {
      // ignore
    }
    notify('새 가이드로 초기화했습니다.');
  };

  return (
    <div className="min-h-screen bg-sand-50">
      <header className="sticky top-0 z-30 border-b border-ink-100 bg-sand-50/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
          <button
            type="button"
            onClick={() => onNavigate('#/')}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-500 transition-colors hover:text-ink-900"
          >
            <ArrowLeft className="h-4 w-4" /> StayGuide
          </button>
          <div className="flex items-center gap-2">
            <div className="hidden items-center gap-2 sm:flex">
              <div className="h-1.5 w-20 overflow-hidden rounded-full bg-ink-100">
                <div className="h-full rounded-full bg-teal-500 transition-all" style={{ width: `${completion}%` }} />
              </div>
              <span className="text-[11px] text-ink-500">완성도 {completion}%</span>
            </div>
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center gap-1 rounded-lg px-2 py-1.5 text-[11px] text-ink-500 transition-colors hover:bg-ink-100 hover:text-ink-900"
            >
              <RotateCcw className="h-3.5 w-3.5" /> 초기화
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 pb-32 pt-7 lg:pb-16">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="font-display text-[26px] leading-tight text-ink-900 sm:text-[32px]">
              3분 가이드북 만들기
            </h1>
            <p className="mt-2 max-w-xl text-[13px] leading-relaxed text-ink-500">
              숙소 정보를 입력하면 휴대폰 미리보기 안에서 15개국어 가이드북이 바로 만들어집니다. 다 채우지 않아도
              지금 바로 링크와 QR을 만들 수 있습니다.
            </p>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-ink-100 bg-white px-2 py-1.5">
            <span className="pl-1 text-[11px] text-ink-300">미리보기 언어</span>
            <LangPicker value={lang} onChange={setLang} labels={preview.labels} tone="light" />
          </div>
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_400px]">
          {/* editor */}
          <div key={formKey} className="space-y-4">
            <FormSection index="01" title="숙소 기본 정보" desc="게스트가 가장 먼저 보는 부분입니다.">
              <div>
                <FieldLabel>숙소명 *</FieldLabel>
                <input
                  className={fieldClass}
                  value={data.name}
                  onChange={(e) => set('name', e.target.value)}
                  placeholder="예: 낙원하우스"
                  maxLength={60}
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <FieldLabel>지역</FieldLabel>
                  <input
                    className={fieldClass}
                    value={data.city}
                    onChange={(e) => set('city', e.target.value)}
                    placeholder="예: 서울 마포구 대흥동"
                    maxLength={60}
                  />
                </div>
                <div>
                  <FieldLabel>호스트 연락처</FieldLabel>
                  <input
                    className={fieldClass}
                    value={data.contact}
                    onChange={(e) => set('contact', e.target.value)}
                    placeholder="예: 왓츠앱 +82 10-0000-0000 / 이메일"
                    maxLength={80}
                  />
                </div>
              </div>
              <div>
                <FieldLabel hint="에어비앤비 주소 대신 간단히">주소·위치 안내</FieldLabel>
                <input
                  className={fieldClass}
                  value={data.address}
                  onChange={(e) => set('address', e.target.value)}
                  placeholder="예: 서울 마포구 대흥동 · 대흥역 6호선 1·2번 출구 방면"
                  maxLength={140}
                />
              </div>
              <div>
                <FieldLabel>한 줄 소개</FieldLabel>
                <input
                  className={fieldClass}
                  value={data.tagline}
                  onChange={(e) => set('tagline', e.target.value)}
                  placeholder="예: 서울 마포, 대흥역 근처의 조용한 게스트하우스"
                  maxLength={100}
                />
              </div>
            </FormSection>

            <FormSection index="02" title="체크인 · 체크아웃">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <FieldLabel>체크인</FieldLabel>
                  <input
                    type="time"
                    className={fieldClass}
                    value={data.checkIn}
                    onChange={(e) => set('checkIn', e.target.value)}
                  />
                </div>
                <div>
                  <FieldLabel>체크아웃</FieldLabel>
                  <input
                    type="time"
                    className={fieldClass}
                    value={data.checkOut}
                    onChange={(e) => set('checkOut', e.target.value)}
                  />
                </div>
              </div>
            </FormSection>

            <FormSection index="03" title="와이파이" desc="외국인 게스트가 가장 많이 묻는 정보입니다.">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <FieldLabel>네트워크 이름 (SSID)</FieldLabel>
                  <input
                    className={cx(fieldClass, 'font-mono text-[13px]')}
                    value={data.wifiName}
                    onChange={(e) => set('wifiName', e.target.value)}
                    placeholder="예: NakwonHouse_Guest"
                    maxLength={60}
                  />
                </div>
                <div>
                  <FieldLabel>비밀번호</FieldLabel>
                  <div className="relative">
                    <input
                      type={showPw ? 'text' : 'password'}
                      className={cx(fieldClass, 'pr-11 font-mono text-[13px]')}
                      value={data.wifiPass}
                      onChange={(e) => set('wifiPass', e.target.value)}
                      placeholder="예: stay-nakwon"
                      maxLength={60}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPw((v) => !v)}
                      className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-ink-300 hover:bg-ink-50 hover:text-ink-700"
                      aria-label={showPw ? '비밀번호 숨기기' : '비밀번호 보기'}
                    >
                      {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>
              </div>
              <p className="rounded-lg bg-sand-100 px-3 py-2 text-[11.5px] leading-relaxed text-ink-500">
                와이파이 정보는 가이드 링크를 받은 사람이면 누구나 볼 수 있습니다. 링크는 게스트에게만
                보내 주세요.
              </p>
            </FormSection>

            <FormSection
              index="04"
              title="하우스 룰"
              desc="고른 룰은 15개국어로 자동 번역되어 표시됩니다."
            >
              <div className="flex flex-wrap gap-2">
                {HOUSE_RULES.map((rule) => {
                  const active = data.rules.includes(rule.id);
                  const Icon = rule.icon;
                  return (
                    <button
                      key={rule.id}
                      type="button"
                      onClick={() => toggleRule(rule.id)}
                      aria-pressed={active}
                      className={cx(
                        'inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[12px] transition-colors',
                        active
                          ? 'border-teal-600/40 bg-teal-600/10 font-medium text-teal-700'
                          : 'border-ink-100 bg-white text-ink-700 hover:border-ink-300',
                      )}
                    >
                      {active ? <Check className="h-3.5 w-3.5" /> : <Icon className="h-3.5 w-3.5 text-ink-300" />}
                      {rule.text.ko.title}
                    </button>
                  );
                })}
              </div>

              <div>
                <FieldLabel hint={`${data.customRules.length}/10`}>직접 입력한 규칙</FieldLabel>
                <div className="flex gap-2">
                  <input
                    className={fieldClass}
                    value={customRule}
                    onChange={(e) => setCustomRule(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        addCustomRule();
                      }
                    }}
                    placeholder="예: 체크인 전 짐 보관은 미리 메시지로 알려 주세요"
                    maxLength={120}
                  />
                  <button
                    type="button"
                    onClick={addCustomRule}
                    className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-ink-900 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-ink-700"
                  >
                    <Plus className="h-3.5 w-3.5" /> 추가
                  </button>
                </div>
                {data.customRules.length > 0 && (
                  <ul className="mt-2.5 space-y-1.5">
                    {data.customRules.map((rule, i) => (
                      <li
                        key={`${rule}-${i}`}
                        className="flex items-center justify-between gap-2 rounded-lg bg-sand-100 px-3 py-2 text-[12.5px] text-ink-700"
                      >
                        <span>{rule}</span>
                        <button
                          type="button"
                          onClick={() =>
                            setData((d) => ({ ...d, customRules: d.customRules.filter((_, idx) => idx !== i) }))
                          }
                          className="rounded p-1 text-ink-300 hover:bg-white hover:text-clay-600"
                          aria-label="삭제"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
                <p className="mt-2 text-[11px] leading-relaxed text-ink-300">
                  직접 입력한 규칙은 한국어로 그대로 저장되고, 게스트가 다른 언어를 고르면 AI 번역으로 보여 줍니다. 15개국어
                  완역이 필요하면 위의 표준 룰을 쓰세요.
                </p>
              </div>
            </FormSection>

            <FormSection
              index="05"
              title="주변 안내"
              desc="한 줄에 하나씩 적으면 가이드에서 목록으로 보입니다."
            >
              <MultiLineField
                label="오시는 길 · 교통"
                hint="공항버스, 지하철, 택시"
                placeholder={'공항 리무진 6015번 · 인천공항 → 공덕역 하차\n지하철 6호선 대흥역 1·2번 출구'}
                lines={data.transport}
                onChange={(lines) => set('transport', lines)}
              />
              <MultiLineField
                label="맛집"
                hint="도보·지하철 기준"
                placeholder={'경의선 숲길 카페·베이커리 (도보 5분)\n광장시장 빈대떡·칼국수 (지하철 15분)'}
                lines={data.food}
                onChange={(lines) => set('food', lines)}
              />
              <MultiLineField
                label="주변 볼거리"
                hint="산책·관광"
                placeholder={'경의선 숲길 공원 (도보 5분)\n창덕궁·북촌 한옥마을 (지하철 10~15분)'}
                lines={data.nearby}
                onChange={(lines) => set('nearby', lines)}
              />
              <div>
                <FieldLabel>호스트 한마디</FieldLabel>
                <textarea
                  rows={2}
                  className={cx(fieldClass, 'resize-y leading-relaxed')}
                  value={data.hostNote}
                  onChange={(e) => set('hostNote', e.target.value)}
                  placeholder="예: 도착 전 궁금한 점은 언제든 메시지로 물어보세요."
                  maxLength={240}
                />
              </div>
              <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-ink-100 bg-sand-50 px-3.5 py-3">
                <input
                  type="checkbox"
                  checked={data.kPortrait}
                  onChange={(e) => set('kPortrait', e.target.checked)}
                  className="mt-0.5 h-4 w-4 shrink-0 accent-teal-600"
                />
                <span>
                  <span className="block text-[12.5px] font-medium text-ink-700">
                    서울 여행 기념 K-포트레이트 카드 보여 주기 (선택)
                  </span>
                  <span className="mt-0.5 block text-[11px] leading-relaxed text-ink-300">
                    게스트 가이드 아래에 ‘서울 여행 기념 AI 한복·K-스타일 프로필’ 카드가 한 장 붙습니다. 끄면
                    표시되지 않습니다.
                  </span>
                </span>
              </label>
            </FormSection>

            <FormSection index="06" title="공유하기" desc="지금 만든 가이드를 링크와 QR로 내보냅니다.">
              <div className="grid gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={copyLink}
                  className="flex items-center justify-center gap-2 rounded-xl bg-teal-600 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-teal-700"
                >
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  {copied ? '복사됨' : '공유 링크 복사'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (!requireName()) return;
                    setShowQr(true);
                  }}
                  className="flex items-center justify-center gap-2 rounded-xl bg-ink-900 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-ink-700"
                >
                  <QrCode className="h-4 w-4" /> QR 포스터 만들기
                </button>
              </div>
              <p className="text-[12px] font-medium leading-relaxed text-ink-700">
                QR 포스터는 출력해서 숙소 현관/냉장고에 붙여놓으세요. A4 한 장에 다 나오게 맞췄습니다.
              </p>
              <p className="text-[11.5px] leading-relaxed text-ink-300">
                가이드 내용은 서버에 저장되지 않고 링크 안에 압축되어 담깁니다. 링크를 새로 만들면 이전 링크의
                내용은 그대로 남습니다.
              </p>
            </FormSection>

            <p className="px-1 text-[11.5px] leading-relaxed text-ink-300">
              계속 쓰고 싶으시면 이 브라우저에만 임시 저장됩니다. 실제 게스트 운영용으로 쓰시려면{' '}
              <button
                type="button"
                onClick={() => onNavigate('#/sample')}
                className="inline-flex items-center gap-0.5 font-medium text-teal-600 hover:underline"
              >
                낙원하우스 샘플 <ChevronRight className="h-3 w-3" />
              </button>
              을 참고해 보세요.
            </p>
          </div>

          {/* preview */}
          <div className="lg:sticky lg:top-20">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-300">
                실시간 미리보기
              </span>
              <span className="text-[11px] text-ink-300">{lang === 'ko' ? '입력하는 대로 바뀌립니다' : langName(lang)}</span>
            </div>

            {lang !== 'ko' && (
              <div className="mb-3 rounded-xl border border-ink-100 bg-white px-3 py-2.5">
                {preview.status === 'ok' ? (
                  <div className="flex items-start gap-2 text-[11.5px] leading-relaxed text-ink-500">
                    <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-clay-500" />
                    <span>
                      AI 번역을 적용했습니다. 화면 문구와 표준 룰은 내장 번역으로 바로 보입니다.
                    </span>
                  </div>
                ) : preview.status === 'loading' ? (
                  <div className="flex items-center gap-2 text-[11.5px] text-ink-500">
                    <span className="h-3 w-3 animate-spin rounded-full border-2 border-ink-200 border-t-teal-600" />
                    번역 중…
                  </div>
                ) : preview.status === 'unconfigured' ? (
                  <p className="text-[11.5px] leading-relaxed text-clay-600">
                    AI 번역이 아직 설정되지 않아 호스트가 쓴 글은 한국어 원문으로 보입니다. 화면 문구·표준 룰은
                    {' '}
                    {langName(lang)}로 이미 바뀌어 있습니다.
                  </p>
                ) : (
                  <button
                    type="button"
                    onClick={preview.request}
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-teal-600 px-3 py-2 text-[12px] font-semibold text-white transition-colors hover:bg-teal-700"
                  >
                    <Sparkles className="h-3.5 w-3.5" /> 내 글을 이 언어로 번역
                  </button>
                )}
              </div>
            )}
            <div className="mx-auto w-full max-w-[400px] rounded-[42px] border-[9px] border-ink-900 bg-ink-900 p-0 shadow-phone">
              <div className="relative">
                <div className="pointer-events-none absolute left-1/2 top-2 z-10 h-1.5 w-16 -translate-x-1/2 rounded-full bg-white/20" />
                <div className="no-scrollbar max-h-[640px] overflow-y-auto rounded-[33px] bg-sand-100">
                  <GuideView
                    data={previewData}
                    lang={lang}
                    labels={preview.labels}
                    ruleTexts={preview.ruleTexts}
                    className="rounded-none border-0 shadow-none"
                  />
                </div>
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 rounded-b-[33px] bg-gradient-to-t from-sand-100 via-sand-100/70 to-transparent" />
              </div>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={copyLink}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-ink-100 bg-white px-3 py-2.5 text-xs font-semibold text-ink-700 transition-colors hover:border-ink-300"
              >
                <Link2 className="h-3.5 w-3.5" /> 링크 복사
              </button>
              <button
                type="button"
                onClick={() => {
                  if (!requireName()) return;
                  setShowQr(true);
                }}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-ink-100 bg-white px-3 py-2.5 text-xs font-semibold text-ink-700 transition-colors hover:border-ink-300"
              >
                <QrCode className="h-3.5 w-3.5" /> QR 포스터
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* mobile action bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-ink-100 bg-white/95 px-4 py-3 backdrop-blur lg:hidden">
        <div className="mx-auto flex max-w-md gap-2">
          <button
            type="button"
            onClick={copyLink}
            className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-teal-600 px-3 py-3 text-[13px] font-semibold text-white"
          >
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            {copied ? '복사됨' : '링크 복사'}
          </button>
          <button
            type="button"
            onClick={() => {
              if (!requireName()) return;
              setShowQr(true);
            }}
            className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-ink-900 px-3 py-3 text-[13px] font-semibold text-white"
          >
            <QrCode className="h-4 w-4" /> QR 포스터
          </button>
        </div>
      </div>

      {toast && (
        <div className="pointer-events-none fixed bottom-24 left-1/2 z-50 -translate-x-1/2 rounded-full bg-ink-900 px-4 py-2 text-[12px] font-medium text-white shadow-card lg:bottom-8">
          {toast}
        </div>
      )}

      {showQr && (
        <QrPoster
          data={normalize(data)}
          lang={lang}
          onClose={() => setShowQr(false)}
        />
      )}

    </div>
  );
}
