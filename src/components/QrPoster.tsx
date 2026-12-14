import { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { Check, Copy, Download, Loader2, Printer, X } from 'lucide-react';
import type { GuideData } from '../types';
import { getLabels } from '../i18n';
import { copyText } from '../lib/utils';
import { bytesOf, shareUrl } from '../lib/codec';

interface QrPosterProps {
  data: GuideData;
  lang: string;
  onClose: () => void;
}

const LANGS_LINE = '15개국어 · 15 languages · AI translation';
const INFO_LINES = [
  'QR을 찍으면 와이파이 · 체크인 · 하우스 룰이 열립니다',
  'Scan to open Wi-Fi, check-in and house rules',
  'QRを読み取るとWi-Fi・チェックイン・ハウスルールが開きます',
  '扫码查看 Wi-Fi、入住与入住须知',
];
const INK = '#101B26';
const SAND = '#FBF8F2';
const CLAY = '#D2683F';

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let line = '';
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines.length ? lines : [text];
}

export function QrPoster({ data, lang, onClose }: QrPosterProps) {
  const t = getLabels(lang);
  const [qr, setQr] = useState<string | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const url = shareUrl(data);
  const urlBytes = bytesOf(url);

  useEffect(() => {
    let alive = true;
    QRCode.toDataURL(url, {
      margin: 1,
      width: 1024,
      errorCorrectionLevel: 'M',
      color: { dark: INK, light: '#FFFFFF' },
    })
      .then((dataUrl) => {
        if (alive) setQr(dataUrl);
      })
      .catch(() => {
        if (alive)
          setError(
            lang === 'ko'
              ? '가이드 내용이 너무 길어 QR을 만들 수 없습니다. 주변 안내 항목을 조금 줄여 주세요.'
              : 'The guide is too long for a QR code. Please shorten the nearby / transport lists.',
          );
      });
    return () => {
      alive = false;
    };
  }, [url, lang]);

  const drawPoster = async (): Promise<HTMLCanvasElement | null> => {
    if (!qr) return null;
    const canvas = document.createElement('canvas');
    canvas.width = 1240;
    canvas.height = 1754;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    ctx.fillStyle = SAND;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // top accent
    ctx.fillStyle = INK;
    ctx.fillRect(0, 0, canvas.width, 22);
    ctx.fillStyle = CLAY;
    ctx.fillRect(0, 22, canvas.width * 0.28, 8);

    ctx.textBaseline = 'top';
    // brand
    ctx.fillStyle = CLAY;
    ctx.font = '600 26px Georgia, serif';
    ctx.fillText('S T A Y G U I D E', 96, 92);

    ctx.fillStyle = '#9AA8B5';
    ctx.font = '500 20px Helvetica, Arial, sans-serif';
    const right = 'GUEST GUIDE · QR';
    ctx.fillText(right, canvas.width - 96 - ctx.measureText(right).width, 98);

    // house name
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = INK;
    ctx.font = '600 76px Georgia, "Apple SD Gothic Neo", serif';
    const nameLines = wrapText(ctx, data.name || t.untitled, canvas.width - 192).slice(0, 2);
    let y = 250;
    for (const line of nameLines) {
      ctx.fillText(line, 96, y);
      y += 86;
    }

    ctx.fillStyle = '#4C5C6B';
    ctx.font = '400 28px Helvetica, Arial, sans-serif';
    const cityLines = wrapText(ctx, data.city || data.address || '', canvas.width - 192).slice(0, 2);
    y += 4;
    for (const line of cityLines) {
      ctx.fillText(line, 96, y);
      y += 38;
    }

    // QR card
    const cardW = 760;
    const cardX = (canvas.width - cardW) / 2;
    const cardY = 470;
    const cardH = 800;
    ctx.save();
    ctx.shadowColor = 'rgba(16,27,38,0.18)';
    ctx.shadowBlur = 40;
    ctx.shadowOffsetY = 18;
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.roundRect(cardX, cardY, cardW, cardH, 36);
    ctx.fill();
    ctx.restore();

    const img = new Image();
    img.src = qr;
    await new Promise<void>((resolve, reject) => {
      if (img.complete) resolve();
      else {
        img.onload = () => resolve();
        img.onerror = () => reject(new Error('qr image'));
      }
    });
    const qrSize = 590;
    ctx.drawImage(img, cardX + (cardW - qrSize) / 2, cardY + 50, qrSize, qrSize);

    ctx.textAlign = 'center';
    ctx.fillStyle = INK;
    ctx.font = '600 30px Helvetica, Arial, sans-serif';
    ctx.fillText('SCAN FOR WI-FI · CHECK-IN · HOUSE RULES', canvas.width / 2, cardY + 690);
    ctx.fillStyle = '#9AA8B5';
    ctx.font = '400 24px Helvetica, Arial, sans-serif';
    ctx.fillText(LANGS_LINE, canvas.width / 2, cardY + 738);
    ctx.textAlign = 'left';

    // four-language instruction block
    ctx.textAlign = 'center';
    ctx.fillStyle = '#6B7684';
    ctx.font = '400 22px Helvetica, "Apple SD Gothic Neo", Arial, sans-serif';
    INFO_LINES.forEach((line, i) => {
      ctx.fillText(line, canvas.width / 2, 1350 + i * 38);
    });
    ctx.textAlign = 'left';

    // facts row
    const factY = 1610;
    ctx.fillStyle = '#E3E8ED';
    ctx.fillRect(96, factY - 40, canvas.width - 192, 2);
    ctx.fillStyle = '#4C5C6B';
    ctx.font = '400 26px Helvetica, Arial, sans-serif';
    ctx.fillText(`${t.checkIn} ${data.checkIn}`, 96, factY + 6);
    ctx.fillText(`${t.checkOut} ${data.checkOut}`, 400, factY + 6);
    if (data.contact) {
      ctx.textAlign = 'right';
      ctx.fillText(data.contact, canvas.width - 96, factY + 6);
      ctx.textAlign = 'left';
    }

    ctx.fillStyle = '#9AA8B5';
    ctx.font = '400 22px Helvetica, Arial, sans-serif';
    ctx.fillText('Made with StayGuide · multilingual guest guidebook', 96, 1690);
    return canvas;
  };

  // 미리보기는 실제 다운로드 파일과 같은 캔버스를 축소해 보여 준다.
  useEffect(() => {
    if (!qr) return;
    let alive = true;
    drawPoster()
      .then((canvas) => {
        if (alive && canvas) setPreview(canvas.toDataURL('image/png'));
      })
      .catch(() => undefined);
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [qr]);

  const download = async () => {    setDownloading(true);
    try {
      const canvas = await drawPoster();
      if (!canvas) return;
      const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/png'));
      if (!blob) return;
      const href = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = href;
      a.download = `${(data.name || 'stayguide').replace(/[^\p{L}\p{N}\-_\s]/gu, '').trim() || 'stayguide'}-qr-poster.png`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.setTimeout(() => URL.revokeObjectURL(href), 4000);
    } finally {
      setDownloading(false);
    }
  };

  const print = async () => {
    if (!qr) return;
    const safe = (s: string) =>
      s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    const html = `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><title>${safe(
      data.name || 'StayGuide',
    )} — QR poster</title><style>
      @page { size: A4 portrait; margin: 0; }
      * { box-sizing: border-box; }
      html, body { width: 210mm; height: 297mm; margin: 0; padding: 0; overflow: hidden; }
      body { background: ${SAND}; color: ${INK}; font-family: -apple-system, "Apple SD Gothic Neo", "Malgun Gothic", Helvetica, Arial, sans-serif; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
      .sheet { width: 210mm; height: 297mm; max-height: 297mm; overflow: hidden; display: flex; flex-direction: column; page-break-inside: avoid; page-break-after: avoid; break-inside: avoid; break-after: avoid; }
      .poster { flex: 1 1 auto; min-height: 0; overflow: hidden; padding: 13mm 16mm 11mm; display: flex; flex-direction: column; }
      .brand { flex: none; display: flex; justify-content: space-between; font-size: 9pt; letter-spacing: 0.28em; color: ${CLAY}; font-weight: 600; }
      h1 { flex: none; font-family: Georgia, "Apple SD Gothic Neo", serif; font-size: 30pt; line-height: 1.1; margin: 9mm 0 3mm; font-weight: 600; overflow-wrap: anywhere; }
      .city { flex: none; font-size: 11pt; color: #4C5C6B; margin: 0; overflow-wrap: anywhere; }
      .card { flex: none; margin: 9mm auto 0; background: #fff; border-radius: 7mm; padding: 8mm 8mm 6mm; box-shadow: 0 4mm 12mm rgba(16,27,38,0.12); display: flex; flex-direction: column; align-items: center; width: 140mm; }
      .card img { width: 108mm; height: 108mm; display: block; }
      .scan { margin-top: 5mm; font-size: 9.5pt; font-weight: 600; letter-spacing: 0.08em; text-align: center; }
      .langs { margin-top: 2mm; font-size: 8.5pt; color: #9AA8B5; }
      .info { flex: none; margin-top: 7mm; text-align: center; font-size: 9pt; color: #6B7684; line-height: 1.6; }
      .info p { margin: 0; }
      .facts { flex: none; margin-top: auto; border-top: 0.4mm solid #E3E8ED; padding-top: 4mm; display: flex; justify-content: space-between; gap: 6mm; font-size: 10pt; color: #4C5C6B; }
      .foot { flex: none; margin-top: 3mm; font-size: 8pt; color: #9AA8B5; }
      .accent { flex: none; height: 2mm; background: ${INK}; }
      .accent2 { flex: none; height: 1mm; width: 28%; background: ${CLAY}; }
      @media print { html, body, .sheet { width: 210mm; height: 297mm; max-height: 297mm; overflow: hidden; } }
    </style></head><body>
      <div class="sheet">
      <div class="accent"></div><div class="accent2"></div>
      <div class="poster">
        <div class="brand"><span>STAYGUIDE</span><span>GUEST GUIDE · QR</span></div>
        <h1>${safe(data.name || t.untitled)}</h1>
        <p class="city">${safe(data.city || data.address)}</p>
        <div class="card">
          <img src="${qr}" alt="QR code" />
          <div class="scan">SCAN FOR WI-FI · CHECK-IN · HOUSE RULES</div>
          <div class="langs">${LANGS_LINE}</div>
        </div>
        <div class="info">
          <p>QR을 찍으면 와이파이 · 체크인 · 하우스 룰이 열립니다</p>
          <p>Scan to open Wi-Fi, check-in and house rules</p>
          <p>QRを読み取るとWi-Fi・チェックイン・ハウスルールが開きます</p>
          <p>扫码查看 Wi-Fi、入住与入住须知</p>
        </div>
        <div class="facts">
          <span>${safe(t.checkIn)} ${safe(data.checkIn)}</span>
          <span>${safe(t.checkOut)} ${safe(data.checkOut)}</span>
          <span>${safe(data.contact)}</span>
        </div>
        <div class="foot">Made with StayGuide · multilingual guest guidebook</div>
      </div>
      </div>
      </body></html>`;

    const iframe = document.createElement('iframe');
    iframe.setAttribute('aria-hidden', 'true');
    iframe.style.position = 'fixed';
    iframe.style.right = '0';
    iframe.style.bottom = '0';
    iframe.style.width = '0';
    iframe.style.height = '0';
    iframe.style.border = '0';
    document.body.appendChild(iframe);
    const doc = iframe.contentWindow?.document;
    if (!doc) {
      iframe.remove();
      return;
    }
    doc.open();
    doc.write(html);
    doc.close();
    window.setTimeout(() => {
      iframe.contentWindow?.focus();
      iframe.contentWindow?.print();
      window.setTimeout(() => iframe.remove(), 60000);
    }, 350);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-ink-900/70 p-4 backdrop-blur-sm sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-label="QR poster"
    >
      <div className="my-auto w-full max-w-4xl overflow-hidden rounded-3xl bg-sand-50 shadow-phone">
        <div className="flex items-center justify-between border-b border-ink-100 px-5 py-3.5">
          <div>
            <h2 className="text-sm font-semibold text-ink-900">객실 부착용 QR 포스터</h2>
            <p className="text-[11px] text-ink-500">QR에는 이 가이드의 공유 링크가 담깁니다 · {urlBytes} bytes</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-2 text-ink-500 transition-colors hover:bg-ink-100 hover:text-ink-900"
            aria-label="닫기"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="grid gap-6 p-5 sm:p-6 md:grid-cols-[300px_minmax(0,1fr)]">
          {/* poster preview — 실제 다운로드 파일과 같은 캔버스 */}
          <div className="mx-auto w-full max-w-[300px]">
            <div
              className="overflow-hidden rounded-sm bg-white shadow-card ring-1 ring-ink-100"
              style={{ aspectRatio: '210 / 297' }}
            >
              {preview ? (
                <img src={preview} alt="QR 포스터 미리보기" className="block w-full" />
              ) : (
                <div className="flex h-full flex-col items-center justify-center gap-2 bg-sand-50 text-ink-300">
                  {error ? (
                    <span className="px-4 text-center text-[10px] leading-relaxed text-clay-600">{error}</span>
                  ) : (
                    <Loader2 className="h-5 w-5 animate-spin" />
                  )}
                </div>
              )}
            </div>
            <p className="mt-2 text-center text-[10.5px] text-ink-300">A4 · 1240 × 1754 px</p>
          </div>

          {/* controls */}
          <div className="space-y-4">
            <div className="rounded-2xl border border-clay-500/30 bg-clay-50 px-4 py-3">
              <p className="text-[13px] font-semibold leading-relaxed text-ink-900">
                출력해서 숙소 현관/냉장고에 붙여놓으세요
              </p>
              <p className="mt-1 text-[11.5px] leading-relaxed text-ink-500">
                A4 한 장에 다 나오게 맞췄습니다. 인쇄 창에서는 A4 · 한 페이지에 맞추기(또는 배율 100%) ·
                여백 없음을 골라 주세요.
              </p>
            </div>
            <div className="rounded-2xl border border-ink-100 bg-white p-4">
              <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-300">
                공유 링크
              </div>
              <p
                className="mt-1.5 break-all font-mono text-[11px] leading-relaxed text-ink-500"
                title={url}
              >
                {url.length > 96 ? `${url.slice(0, 70)}…${url.slice(-18)}` : url}
              </p>
              <button
                type="button"
                onClick={async () => {
                  const ok = await copyText(url);
                  if (ok) {
                    setCopied(true);
                    window.setTimeout(() => setCopied(false), 1600);
                  }
                }}
                className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-ink-100 px-3 py-2 text-xs font-medium text-ink-700 transition-colors hover:bg-ink-100/70"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-teal-600" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? '복사됨' : '링크 복사'}
              </button>
            </div>

            <button
              type="button"
              onClick={download}
              disabled={!qr || downloading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-clay-500 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-clay-600 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {downloading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Download className="h-4 w-4" />}
              포스터 PNG 다운로드 (A4 150dpi)
            </button>
            <button
              type="button"
              onClick={print}
              disabled={!qr}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-ink-900 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-ink-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Printer className="h-4 w-4" />
              인쇄 / PDF로 저장
            </button>
            <ul className="space-y-1.5 text-[11.5px] leading-relaxed text-ink-500">
              <li>· 출력해서 숙소 현관/냉장고에 붙여놓으세요. 게스트가 QR을 찍으면 가이드가 열립니다.</li>
              <li>· 인쇄 창에서 프린터 대신 &lsquo;PDF로 저장&rsquo;을 고르면 PDF 파일이 됩니다.</li>
              <li>· 포스터에는 이 가이드의 QR만 담기며, 개인정보나 결제 정보는 들어가지 않습니다.</li>
              <li>· 내용을 수정하면 새 링크가 만들어지므로 포스터를 다시 받아 주세요.</li>
            </ul>
            {urlBytes > 1400 && (
              <p className="rounded-lg bg-clay-50 px-3 py-2 text-[11.5px] leading-relaxed text-clay-600">
                안내 내용이 많아 QR이 촘촘합니다. 주변 안내 항목을 10개 이내로 줄이면 게스트 폰에서 더 잘 읽힙니다.
              </p>
            )}
            {error && <p className="text-[11.5px] text-clay-600">{error}</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
