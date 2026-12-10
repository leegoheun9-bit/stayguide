import { useMemo, useState } from 'react';
import { AlertTriangle, ArrowLeft, ArrowRight } from 'lucide-react';
import { emptyGuide } from '../types';
import { applyGuideText } from '../types';
import { decodeGuide } from '../lib/codec';
import { GuideView } from './GuideView';
import { LangPicker } from './LangPicker';
import { useLocalization } from '../lib/translate';
import { initialLang, rememberLang } from '../lib/langPref';

interface SharedGuideProps {
  payload: string;
  onNavigate: (hash: string) => void;
}

export function SharedGuide({ payload, onNavigate }: SharedGuideProps) {
  const [lang, setLang] = useState<string>(() => initialLang());
  const data = useMemo(() => decodeGuide(payload), [payload]);
  const loc = useLocalization(data ?? emptyGuide(), lang, { auto: Boolean(data) });

  const changeLang = (next: string) => {
    setLang(next);
    rememberLang(next);
  };

  if (!data) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-sand-100 px-4">
        <div className="w-full max-w-md rounded-3xl border border-ink-100 bg-white p-7 text-center shadow-card">
          <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-clay-50 text-clay-500">
            <AlertTriangle className="h-5 w-5" />
          </span>
          <h1 className="mt-4 font-display text-[22px] text-ink-900">링크를 열 수 없습니다</h1>
          <p className="mt-2 text-[12.5px] leading-relaxed text-ink-500">
            주소가 일부 잘렸거나 오래된 링크일 수 있습니다. 호스트에게 링크를 다시 받아 주세요.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('#/')}
            className="mt-5 inline-flex items-center gap-1.5 rounded-xl bg-ink-900 px-5 py-3 text-[13px] font-semibold text-white"
          >
            StayGuide로 가기 <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    );
  }

  const viewData = applyGuideText(data, loc.text);
  const aiState = loc.status === 'ok' ? 'ok' : loc.status === 'loading' ? 'loading' : 'none';
  // AI 번역이 꺼져 있으면 호스트가 쓴 한국어 문장이 그대로 보인다 — 그때만 안내
  const hostTextShown = !loc.text && lang !== 'ko';
  const notice =
    hostTextShown && (loc.status === 'unconfigured' || loc.status === 'error')
      ? loc.labels.hostOriginal
      : undefined;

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

      <main className="mx-auto max-w-3xl px-4 pb-16 pt-6">
        <GuideView
          data={viewData}
          lang={lang}
          labels={loc.labels}
          ruleTexts={loc.ruleTexts}
          onLangChange={changeLang}
          aiState={aiState}
          notice={notice}
        />
        <div className="mx-auto mt-6 max-w-[480px] text-center">
          <button
            type="button"
            onClick={() => onNavigate('#/create')}
            className="text-[11.5px] font-medium text-ink-300 underline-offset-2 hover:text-ink-700 hover:underline"
          >
            나도 StayGuide로 우리 숙소 가이드 만들기
          </button>
        </div>
      </main>
    </div>
  );
}
