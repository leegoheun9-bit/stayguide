import { useState } from 'react';
import { ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';
import type { GuideData } from '../types';
import { applyGuideText, isBuiltInLang } from '../types';
import { NAKWON_SAMPLE } from '../data/sample';
import { GuideView } from './GuideView';
import { LangPicker } from './LangPicker';
import { useLocalization } from '../lib/translate';
import { initialLang, rememberLang } from '../lib/langPref';

interface SamplePageProps {
  onNavigate: (hash: string) => void;
}

export function SamplePage({ onNavigate }: SamplePageProps) {
  const [lang, setLang] = useState<string>(() => initialLang());

  const changeLang = (next: string) => {
    setLang(next);
    rememberLang(next);
  };

  // 내장 15개국어는 이미 완역된 샘플을 쓰고, 그 밖의 언어는 AI 번역이 채운다.
  const builtIn = isBuiltInLang(lang);
  const sampleData: GuideData = builtIn ? NAKWON_SAMPLE[lang] : NAKWON_SAMPLE.en;
  const loc = useLocalization(sampleData, lang, { auto: !builtIn, localizedSource: builtIn });
  const viewData = applyGuideText(sampleData, loc.text);
  const aiState = builtIn ? 'none' : loc.status === 'ok' ? 'ok' : loc.status === 'loading' ? 'loading' : 'off';

  const notice =
    !builtIn && (loc.status === 'unconfigured' || loc.status === 'error')
      ? loc.labels.hostOriginal
      : undefined;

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
          <LangPicker value={lang} onChange={changeLang} labels={loc.labels} aiState={aiState} />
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
            오른쪽 위 지구본을 눌러 언어를 골라 보세요. 내장 15개국어는 화면 문구·표준 하우스 룰까지 완역되어 있고,
            목록의 다른 언어는 AI 번역으로 열립니다. 호스트가 쓴 소개·주변 안내도 같은 언어로 바뀝니다.
          </p>
        </div>

        <GuideView
          data={viewData}
          lang={lang}
          labels={loc.labels}
          ruleTexts={loc.ruleTexts}
          onLangChange={changeLang}
          aiState={aiState}
          notice={notice}
          sample
        />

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
