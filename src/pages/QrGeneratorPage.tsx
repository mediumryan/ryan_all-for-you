import { useState, useEffect, useRef } from 'react';
import QRCode from 'qrcode';
import { AdBanner } from '../components/common/AdBanner';

export const QrGeneratorPage = () => {
  const [text, setText] = useState('https://allforyou.kr');
  const [qrColor, setQrColor] = useState('#000000');
  const [bgColor, setBgColor] = useState('#ffffff');
  const [size, setSize] = useState<number>(300);
  const [copied, setCopied] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!canvasRef.current || !text.trim()) return;

    QRCode.toCanvas(
      canvasRef.current,
      text,
      {
        width: size,
        margin: 2,
        color: {
          dark: qrColor,
          light: bgColor,
        },
      },
      (error) => {
        if (error) console.error(error);
      }
    );
  }, [text, qrColor, bgColor, size]);

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const url = canvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = url;
    a.download = `qrcode_${Date.now()}.png`;
    a.click();
  };

  const handleCopyImage = async () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    try {
      canvas.toBlob(async (blob) => {
        if (!blob) return;
        await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      });
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div>
          <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
            FAST QR CODE GENERATOR
          </span>
          <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
            초간단 무료 QR 코드 생성기
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            링크(URL), 와이파이, 텍스트를 입력하면 브라우저에서 즉시 고화질 QR 코드를 생성합니다.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* 입력 및 설정 영역 (7 cols) */}
          <div className="lg:col-span-7 space-y-5">
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                QR 코드로 변환할 내용 (URL, 텍스트 등)
              </label>
              <textarea
                rows={3}
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="https://example.com 또는 공유할 텍스트를 입력하세요"
                className="w-full rounded-xl border border-slate-300 p-3 text-sm focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800"
              />
            </div>

            {/* 빠른 프리셋 버튼 */}
            <div className="flex flex-wrap gap-2 text-xs">
              <span className="text-slate-400 self-center">예시:</span>
              <button
                type="button"
                onClick={() => setText('https://naver.com')}
                className="rounded-md bg-slate-100 px-2.5 py-1 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
              >
                네이버 링크
              </button>
              <button
                type="button"
                onClick={() => setText('WIFI:S:MyWifi;T:WPA;P:12345678;;')}
                className="rounded-md bg-slate-100 px-2.5 py-1 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
              >
                와이파이 자동연결
              </button>
            </div>

            {/* 디자인 커스텀 옵션 */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2">
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  QR 패턴 색상
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={qrColor}
                    onChange={(e) => setQrColor(e.target.value)}
                    className="h-9 w-9 rounded-lg border border-slate-300 p-0.5 cursor-pointer dark:border-slate-700"
                  />
                  <span className="font-mono text-xs text-slate-600 dark:text-slate-400 uppercase">
                    {qrColor}
                  </span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  배경 색상
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={bgColor}
                    onChange={(e) => setBgColor(e.target.value)}
                    className="h-9 w-9 rounded-lg border border-slate-300 p-0.5 cursor-pointer dark:border-slate-700"
                  />
                  <span className="font-mono text-xs text-slate-600 dark:text-slate-400 uppercase">
                    {bgColor}
                  </span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  해상도 크기 ({size}px)
                </label>
                <select
                  value={size}
                  onChange={(e) => setSize(Number(e.target.value))}
                  className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-800"
                >
                  <option value={200}>200 × 200 (소형)</option>
                  <option value={300}>300 × 300 (기본)</option>
                  <option value={500}>500 × 500 (고화질 인쇄용)</option>
                </select>
              </div>
            </div>
          </div>

          {/* QR 코드 실시간 미리보기 & 다운로드 영역 (5 cols) */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center rounded-2xl bg-slate-50 p-6 border border-slate-200/80 dark:bg-slate-800/40 dark:border-slate-800 text-center">
            <span className="text-xs font-semibold text-slate-500 mb-3">
              실시간 QR 코드 미리보기
            </span>

            <div className="p-3 bg-white rounded-xl shadow-sm border border-slate-200">
              <canvas ref={canvasRef} className="max-w-[220px] max-h-[220px]" />
            </div>

            <div className="mt-5 flex w-full flex-col sm:flex-row gap-2 justify-center">
              <button
                onClick={handleDownload}
                className="rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-indigo-700 transition"
              >
                📥 PNG 다운로드
              </button>
              <button
                onClick={handleCopyImage}
                className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 transition"
              >
                {copied ? '✓ 클립보드 복사됨!' : '📋 이미지 복사'}
              </button>
            </div>
          </div>
        </div>
      </div>

      <AdBanner format="horizontal-responsive" label="QR 생성기 하단 추천 광고" />

      {/* SEO & 가이드 */}
      <article className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 leading-relaxed space-y-3">
        <h2 className="text-base font-bold text-slate-900 dark:text-white">
          💡 QR 코드 활용 팁
        </h2>
        <p>
          본 QR 코드 생성기는 별도의 외부 서버를 거치지 않고 사용자 브라우저의 캔버스(Canvas) 메모리 안에서
          즉각 렌더링되므로, 민감한 개인정보나 와이파이 비밀번호를 입력해도 외부로 유출될 염려가 전혀 없습니다.
        </p>
      </article>
    </div>
  );
};
