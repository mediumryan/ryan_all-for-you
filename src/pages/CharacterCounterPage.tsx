import { useState } from 'react';
import { AdBanner } from '../components/common/AdBanner';

export const CharacterCounterPage = () => {
  const [text, setText] = useState('');
  const [byteEncoding, setByteEncoding] = useState<'euckr' | 'utf8'>('euckr');
  const [copied, setCopied] = useState(false);

  // 글자수 통계 계산
  const charWithSpace = text.length;
  const charWithoutSpace = text.replace(/\s/g, '').length;
  const spaceCount = charWithSpace - charWithoutSpace;
  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;
  const lineCount = text ? text.split('\n').length : 0;

  // 바이트 계산
  const calculateBytes = (str: string, encoding: 'euckr' | 'utf8') => {
    let bytes = 0;
    for (let i = 0; i < str.length; i++) {
      const code = str.charCodeAt(i);
      if (code <= 0x007f) {
        bytes += 1;
      } else if (encoding === 'euckr') {
        // EUC-KR: 한글/한자 등 2바이트 (사람인, 잡코리아, 공문서 기준)
        bytes += 2;
      } else {
        // UTF-8: 한글 3바이트
        if (code <= 0x07ff) {
          bytes += 2;
        } else {
          bytes += 3;
        }
      }
    }
    return bytes;
  };

  const totalBytes = calculateBytes(text, byteEncoding);

  const handleCopy = async () => {
    if (!text) return;
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleRemoveExtraSpaces = () => {
    setText(text.replace(/[ \t]+/g, ' ').trim());
  };

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              CHARACTER & BYTE COUNTER
            </span>
            <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              글자수 세기 & 바이트 계산기
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              자기소개서, 레포트, 공문서 작성 시 실시간으로 글자수와 용량을 확인하세요.
            </p>
          </div>

          <div className="flex items-center gap-1.5 self-start sm:self-auto rounded-lg bg-slate-100 p-1 dark:bg-slate-800 text-xs font-medium">
            <button
              onClick={() => setByteEncoding('euckr')}
              className={`rounded-md px-3 py-1.5 transition ${
                byteEncoding === 'euckr'
                  ? 'bg-white text-emerald-700 shadow-sm dark:bg-slate-700 dark:text-emerald-300 font-bold'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400'
              }`}
            >
              EUC-KR (자소서/포털)
            </button>
            <button
              onClick={() => setByteEncoding('utf8')}
              className={`rounded-md px-3 py-1.5 transition ${
                byteEncoding === 'utf8'
                  ? 'bg-white text-emerald-700 shadow-sm dark:bg-slate-700 dark:text-emerald-300 font-bold'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400'
              }`}
            >
              UTF-8 (웹/DB)
            </button>
          </div>
        </div>

        {/* 핵심 통계 요약 배너 */}
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="rounded-xl bg-slate-50 p-4 border border-slate-200/60 dark:bg-slate-800/50 dark:border-slate-800 text-center">
            <div className="text-xs text-slate-500">공백 포함 / 공백 수</div>
            <div className="mt-1 font-mono text-2xl font-black text-slate-800 dark:text-slate-100">
              {charWithSpace.toLocaleString()}
              <span className="text-xs font-normal text-slate-500 ml-1">자 ({spaceCount}칸)</span>
            </div>
          </div>

          <div className="rounded-xl bg-emerald-50/70 p-4 border border-emerald-200/60 dark:bg-emerald-950/40 dark:border-emerald-900 text-center">
            <div className="text-xs text-emerald-700 dark:text-emerald-300 font-medium">공백 제외</div>
            <div className="mt-1 font-mono text-2xl font-black text-emerald-700 dark:text-emerald-300">
              {charWithoutSpace.toLocaleString()}
              <span className="text-xs font-normal text-emerald-600 ml-1">자</span>
            </div>
          </div>

          <div className="rounded-xl bg-slate-50 p-4 border border-slate-200/60 dark:bg-slate-800/50 dark:border-slate-800 text-center">
            <div className="text-xs text-slate-500">
              바이트 ({byteEncoding === 'euckr' ? '2byte' : '3byte'})
            </div>
            <div className="mt-1 font-mono text-2xl font-black text-slate-800 dark:text-slate-100">
              {totalBytes.toLocaleString()}
              <span className="text-xs font-normal text-slate-500 ml-1">Byte</span>
            </div>
          </div>

          <div className="rounded-xl bg-slate-50 p-4 border border-slate-200/60 dark:bg-slate-800/50 dark:border-slate-800 text-center">
            <div className="text-xs text-slate-500">단어 / 줄 수</div>
            <div className="mt-1 font-mono text-xl font-bold text-slate-800 dark:text-slate-100">
              {wordCount}개 / {lineCount}줄
            </div>
          </div>
        </div>

        {/* 텍스트 입력 에어리어 */}
        <div className="mt-6">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="여기에 글을 입력하거나 붙여넣으세요. 글자수와 바이트 수가 실시간으로 집계됩니다..."
            rows={12}
            className="w-full rounded-xl border border-slate-300 p-4 text-sm leading-relaxed placeholder-slate-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          />
        </div>

        {/* 조작 버튼 바 */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex gap-2">
            <button
              onClick={handleRemoveExtraSpaces}
              disabled={!text}
              className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
            >
              연속 공백 정리
            </button>
            <button
              onClick={() => setText('')}
              disabled={!text}
              className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-medium text-rose-700 hover:bg-rose-100 disabled:opacity-50 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-300"
            >
              내용 비우기
            </button>
          </div>

          <button
            onClick={handleCopy}
            disabled={!text}
            className="rounded-lg bg-emerald-600 px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-emerald-700 disabled:opacity-50 transition"
          >
            {copied ? '✓ 복사 완료!' : '전체 내용 복사하기'}
          </button>
        </div>
      </div>

      {/* 광고 영역 */}
      <AdBanner format="horizontal-responsive" label="글자수 계산기 하단 추천 광고" />

      {/* SEO & 이용 팁 가이드 */}
      <article className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 leading-relaxed space-y-3">
        <h2 className="text-base font-bold text-slate-900 dark:text-white">
          💡 자기소개서 바이트(Byte) 계산 주의사항
        </h2>
        <p>
          주요 대기업 채용 사이트(사람인, 잡코리아, 인크루트 등)는 전통적으로 <strong>EUC-KR(한글 2바이트)</strong> 기준을 사용합니다.
          예를 들어 한글 1글자는 2바이트, 영문/숫자/공백은 1바이트, 줄바꿈(엔터)은 2바이트(CRLF)로 계산됩니다.
        </p>
        <p>
          반면 최신 웹 포털이나 클라우드 시스템의 경우 <strong>UTF-8(한글 3바이트)</strong>을 기준으로 집계하는 경우가 있으므로,
          지원하는 회사의 채용 공고에 명시된 기준을 확인하고 상단 옵션을 전환하여 점검하세요.
        </p>
      </article>
    </div>
  );
};
