import { ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';
import { useState } from 'react';
import type { GuideData, Lang } from '../types';
import { NAKWON_SAMPLE } from '../data/sample';
import { GuideView } from './GuideView';
import { LangSwitch } from './LangSwitch';

interface SamplePageProps {
  onNavigate: (hash: string) => void;
}

export function SamplePage({ onNavigate }: SamplePageProps) {
  const [lang, setLang] = useState<Lang>('ko');

  const startFromSample = () => {
    const seed: GuideData = { ...NAKWON_SAMPLE.ko, name: '', customRules: [], hostNote: '' };
    try {
      sessionStorage.setItem('stayguide:seed', JSON.stringify(seed));
    } catch {
      // ignore
    }
    onNavigate('#/create');
  };

  return (
    <div className="min-h-screen bg-sand-100">
      <header className="sticky top-0 z-30 border-b border-ink-100 bg-sand-50/90 backdrop-blur">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-3 px-4 py-3">
          <button
            type="button"
            onClick={() => onNavigate('#/')}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-500 transition-colors hover:text-ink-900"
          >
            <ArrowLeft className="h-4 w-4" /> StayGuide
          </button>
          <LangSwitch value={lang} onChange={setLang} />
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 pb-16 pt-8">
        <div className="mb-6 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[11px] font-medium text-clay-600 ring-1 ring-clay-100">
            <Sparkles className="h-3.5 w-3.5" /> 실제 샘플 · 서울 마포 낙원하우스
          </span>
          <h1 className="mt-4 font-display text-[26px] leading-tight text-ink-900 sm:text-[30px]">
            게스트가 보는 화면 그대로
          </h1>
          <p className="mx-auto mt-2 max-w-md text-[12.5px] leading-relaxed text-ink-500">
            오른쪽 위 언어를 눌러 한국어·English·日本語·中文이 모두 바뀌는지 확인해 보세요. 표준 하우스 룰과
            화면 문구까지 언어별로 번역되어 있습니다.
          </p>
        </div>

        <GuideView data={NAKWON_SAMPLE[lang]} lang={lang} onLangChange={setLang} sample />

        <div className="mx-auto mt-8 max-w-[480px] rounded-2xl border border-ink-100 bg-white p-5 text-center">
          <p className="text-[12.5px] leading-relaxed text-ink-500">
            이 가이드는 체크인 16:00, 대흥역 6호선 1·2번 출구, 공항리무진 6015번, 관광안내 1330 등 실제 운영
            정보로 만들었습니다. 와이파이 값은 샘플용 예시입니다.
          </p>
          <button
            type="button"
            onClick={startFromSample}
            className="mt-4 inline-flex items-center gap-2 rounded-xl bg-ink-900 px-5 py-3 text-[13px] font-semibold text-white transition-colors hover:bg-ink-700"
          >
            이 틀로 내 가이드 만들기 <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </main>
    </div>
  );
}
