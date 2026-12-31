import { ArrowRight, ArrowUpRight, Camera } from 'lucide-react';
import type { GuideLabels } from '../i18n';

/** 서울 여행 기념 K-포트레이트 — 유입 추적용 UTM 포함 */
export const K_PORTRAIT_URL =
  'https://k-portrait.cloud/?utm_source=stayguide&utm_medium=guest_guide&utm_campaign=nakwon_house';

interface KeepsakeCardProps {
  labels: GuideLabels;
}

/**
 * 게스트 가이드 아래에 붙는 선택형 기념 카드 1장.
 * 강요·팝업·배너 없이, 원하는 게스트만 눌러 보는 조용한 카드다.
 */
export function KeepsakeCard({ labels: t }: KeepsakeCardProps) {
  return (
    <section className="px-5 pt-6">
      <a
        href={K_PORTRAIT_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="group block overflow-hidden rounded-2xl border border-clay-100 bg-gradient-to-br from-sand-50 via-white to-clay-50 px-4 py-4 transition-colors hover:border-clay-400/50"
      >
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-clay-500">
            <Camera className="h-3.5 w-3.5" /> {t.keepsake}
          </span>
          <ArrowUpRight className="h-4 w-4 shrink-0 text-ink-300 transition-colors group-hover:text-clay-500" />
        </div>
        <h3 className="mt-2.5 font-display text-[19px] leading-snug tracking-tight text-ink-900">
          {t.keepsakeTitle}
        </h3>
        <p className="mt-1.5 text-[12.5px] leading-relaxed text-ink-500">{t.keepsakeDesc}</p>
        <span className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-ink-900 px-3 py-2 text-[12px] font-semibold text-white transition-colors group-hover:bg-clay-500">
          {t.keepsakeCta} <ArrowRight className="h-3.5 w-3.5" />
        </span>
        <p className="mt-2.5 text-[10.5px] leading-relaxed text-ink-300">{t.keepsakeNote}</p>
      </a>
    </section>
  );
}
