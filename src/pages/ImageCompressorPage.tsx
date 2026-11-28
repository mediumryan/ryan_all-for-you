import { useState, useRef } from 'react';
import { AdBanner } from '../components/common/AdBanner';

export const ImageCompressorPage = () => {
  const [originalFile, setOriginalFile] = useState<File | null>(null);
  const [originalPreview, setOriginalPreview] = useState<string>('');
  const [compressedPreview, setCompressedPreview] = useState<string>('');
  const [compressedBlob, setCompressedBlob] = useState<Blob | null>(null);

  const [quality, setQuality] = useState<number>(0.75); // 품질 75%
  const [targetFormat, setTargetFormat] = useState<'image/jpeg' | 'image/png' | 'image/webp'>('image/jpeg');
  const [maxWidth, setMaxWidth] = useState<number>(1200);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setOriginalFile(file);
    const objectUrl = URL.createObjectURL(file);
    setOriginalPreview(objectUrl);
    processImage(file, quality, targetFormat, maxWidth);
  };

  const processImage = (file: File, q: number, format: string, maxW: number) => {
    setIsProcessing(true);
    const img = new Image();
    img.src = URL.createObjectURL(file);

    img.onload = () => {
      let width = img.width;
      let height = img.height;

      if (width > maxW) {
        height = Math.round((height * maxW) / width);
        width = maxW;
      }

      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // 투명 PNG를 JPG로 변환 시 흰색 배경 채우기
      if (format === 'image/jpeg') {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, width, height);
      }

      ctx.drawImage(img, 0, 0, width, height);

      canvas.toBlob(
        (blob) => {
          setIsProcessing(false);
          if (!blob) return;
          setCompressedBlob(blob);
          setCompressedPreview(URL.createObjectURL(blob));
        },
        format,
        q
      );
    };
  };

  const handleDownload = () => {
    if (!compressedBlob) return;
    const ext = targetFormat === 'image/jpeg' ? 'jpg' : targetFormat === 'image/webp' ? 'webp' : 'png';
    const a = document.createElement('a');
    a.href = URL.createObjectURL(compressedBlob);
    a.download = `compressed_${Date.now()}.${ext}`;
    a.click();
  };

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  const originalSize = originalFile?.size || 0;
  const compressedSize = compressedBlob?.size || 0;
  const savedPercent =
    originalSize > 0 && compressedSize > 0
      ? Math.max(0, Math.round(((originalSize - compressedSize) / originalSize) * 100))
      : 0;

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div>
          <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
            FAST CLIENT-SIDE IMAGE COMPRESSOR
          </span>
          <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
            무료 이미지 압축 & 포맷 변환기
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            사진이나 증명서류를 서버 업로드 없이 브라우저에서 0.1초 만에 용량을 줄이고 WebP/JPG로 변환하세요.
          </p>
        </div>

        {/* 파일 업로드 드롭존 */}
        <div className="mt-6">
          <input
            type="file"
            ref={fileInputRef}
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />
          <div
            onClick={() => fileInputRef.current?.click()}
            className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50/70 p-8 text-center cursor-pointer hover:border-indigo-500 hover:bg-indigo-50/30 transition dark:border-slate-700 dark:bg-slate-800/40"
          >
            <div className="text-4xl">📁</div>
            <div className="mt-3 text-sm font-bold text-slate-800 dark:text-slate-100">
              클릭하여 사진 파일 선택 (JPG, PNG, WebP)
            </div>
            <p className="mt-1 text-xs text-slate-500">
              서버로 전송되지 않고 본인 컴퓨터 브라우저 메모리 안에서만 안전하게 처리됩니다.
            </p>
          </div>
        </div>

        {/* 설정 컨트롤러 */}
        {originalFile && (
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-slate-200/80 pt-6 dark:border-slate-800">
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                변환할 포맷 형식
              </label>
              <select
                value={targetFormat}
                onChange={(e) => {
                  const fmt = e.target.value as any;
                  setTargetFormat(fmt);
                  processImage(originalFile, quality, fmt, maxWidth);
                }}
                className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-800"
              >
                <option value="image/jpeg">JPG / JPEG (공공기관/원서접수용)</option>
                <option value="image/webp">WebP (초경량 웹 표준)</option>
                <option value="image/png">PNG (무손실)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                압축 품질 (Quality: {Math.round(quality * 100)}%)
              </label>
              <input
                type="range"
                min={0.2}
                max={0.95}
                step={0.05}
                value={quality}
                onChange={(e) => {
                  const q = Number(e.target.value);
                  setQuality(q);
                  processImage(originalFile, q, targetFormat, maxWidth);
                }}
                className="w-full accent-indigo-600"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                최대 가로 너비 (해상도 리사이즈)
              </label>
              <select
                value={maxWidth}
                onChange={(e) => {
                  const w = Number(e.target.value);
                  setMaxWidth(w);
                  processImage(originalFile, quality, targetFormat, w);
                }}
                className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-800"
              >
                <option value={800}>800px (모바일/문서용)</option>
                <option value={1200}>1,200px (기본 추천)</option>
                <option value={1920}>1,920px (FHD 고화질)</option>
                <option value={3840}>원본 해상도 유지</option>
              </select>
            </div>
          </div>
        )}

        {/* 비교 미리보기 및 다운로드 */}
        {originalFile && compressedBlob && (
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="rounded-xl border border-slate-200 p-4 text-center dark:border-slate-800">
              <span className="text-xs font-bold text-slate-500">원본 이미지</span>
              <div className="mt-1 font-mono text-sm font-semibold text-slate-700 dark:text-slate-300">
                {formatSize(originalSize)}
              </div>
              <img
                src={originalPreview}
                alt="Original"
                className="mt-3 max-h-56 mx-auto rounded-lg object-contain"
              />
            </div>

            <div className="rounded-xl border border-indigo-200 bg-indigo-50/40 p-4 text-center dark:border-indigo-900/60 dark:bg-indigo-950/20">
              <span className="text-xs font-bold text-indigo-700 dark:text-indigo-400">
                압축 완료 ({savedPercent}% 절감)
              </span>
              <div className="mt-1 font-mono text-base font-extrabold text-indigo-600 dark:text-indigo-300">
                {formatSize(compressedSize)}
              </div>
              <img
                src={compressedPreview}
                alt="Compressed"
                className="mt-3 max-h-56 mx-auto rounded-lg object-contain shadow-sm"
              />

              <div className="mt-4">
                <button
                  onClick={handleDownload}
                  disabled={isProcessing}
                  className="rounded-xl bg-indigo-600 px-6 py-2.5 text-xs font-bold text-white shadow-md hover:bg-indigo-700 transition"
                >
                  📥 압축 이미지 다운로드
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      <AdBanner format="horizontal-responsive" label="이미지 압축기 스폰서 배너" />

      {/* SEO & 보안 안내 */}
      <article className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 leading-relaxed space-y-3">
        <h2 className="text-base font-bold text-slate-900 dark:text-white">
          💡 서버 전송 없는 안전한 개인정보 보호 압축
        </h2>
        <p>
          주민등록증, 자격증 사본, 이력서 증명사진 등 민감한 서류는 외부 서버로 업로드할 경우 정보 유출 위험이 있습니다.
          본 서비스는 HTML5 Canvas API를 통해 <strong>사용자의 브라우저 내부 메모리에서만 100% 동작</strong>하므로 안심하고 사용하실 수 있습니다.
        </p>
      </article>
    </div>
  );
};
