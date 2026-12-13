import { useState, useMemo } from 'react';
import { AdBanner } from '../components/common/AdBanner';
import { ToolGuideArticle } from '../components/common/ToolGuideArticle';

type DiffType = 'added' | 'removed' | 'unchanged';

interface DiffLine {
  type: DiffType;
  text: string;
  leftLineNum?: number;
  rightLineNum?: number;
}

// 간단하고 빠른 Longest Common Subsequence (LCS) 기반 줄 단위 diff
function computeLineDiff(originalText: string, modifiedText: string): DiffLine[] {
  const origLines = originalText.split('\n');
  const modLines = modifiedText.split('\n');

  const m = origLines.length;
  const n = modLines.length;

  // 행 수가 너무 많을 경우 성능 보호 (최대 1,000줄 제한)
  if (m > 1000 || n > 1000) {
    return [
      {
        type: 'unchanged',
        text: '텍스트가 너무 깁니다. 1,000줄 이하로 나누어 비교해 주세요.',
      },
    ];
  }

  // 2D DP 테이블
  const dp: number[][] = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));

  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      if (origLines[i] === modLines[j]) {
        dp[i + 1][j + 1] = dp[i][j] + 1;
      } else {
        dp[i + 1][j + 1] = Math.max(dp[i + 1][j], dp[i][j + 1]);
      }
    }
  }

  // 역추적 (Backtracking)
  const result: DiffLine[] = [];
  let i = m;
  let j = n;

  while (i > 0 || j > 0) {
    if (i > 0 && j > 0 && origLines[i - 1] === modLines[j - 1]) {
      result.unshift({
        type: 'unchanged',
        text: origLines[i - 1],
        leftLineNum: i,
        rightLineNum: j,
      });
      i--;
      j--;
    } else if (j > 0 && (i === 0 || dp[i][j - 1] >= dp[i - 1][j])) {
      result.unshift({
        type: 'added',
        text: modLines[j - 1],
        rightLineNum: j,
      });
      j--;
    } else if (i > 0 && (j === 0 || dp[i][j - 1] < dp[i - 1][j])) {
      result.unshift({
        type: 'removed',
        text: origLines[i - 1],
        leftLineNum: i,
      });
      i--;
    }
  }

  return result;
}

export const TextDiffPage = () => {
  const [originalText, setOriginalText] = useState<string>(
    '안녕하세요,\n금일 요청하신 3분기 기획안 초안을 전달드립니다.\n\n주요 변경 사항:\n- UI 디자인 개편\n- 로딩 속도 15% 개선\n\n감사합니다.'
  );
  const [modifiedText, setModifiedText] = useState<string>(
    '안녕하세요 팀장님,\n금일 요청하신 3분기 기획안 최종본을 전달드립니다.\n\n주요 변경 사항:\n- UI/UX 디자인 전면 개편\n- 로딩 속도 30% 개선\n- 결제 수단 추가\n\n검토 부탁드립니다.\n감사합니다.'
  );

  const [viewMode, setViewMode] = useState<'unified' | 'split'>('unified');

  const diffLines = useMemo(() => {
    return computeLineDiff(originalText, modifiedText);
  }, [originalText, modifiedText]);

  // 통계 계산
  const stats = useMemo(() => {
    let added = 0;
    let removed = 0;
    diffLines.forEach((line) => {
      if (line.type === 'added') added++;
      if (line.type === 'removed') removed++;
    });
    return { added, removed, total: diffLines.length };
  }, [diffLines]);

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                LOCAL TEXT & CODE DIFF CHECKER
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700 border border-emerald-200 dark:bg-emerald-950/40 dark:border-emerald-800 dark:text-emerald-400">
                🔒 100% 브라우저 로컬 안전 처리
              </span>
            </div>
            <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              텍스트 & 문서 차이점(Diff) 비교기
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              두 텍스트를 비교하여 변경·추가·삭제된 문장을 찾아냅니다. 사내 기밀 및 개인정보가 외부 서버로 절대 전송되지 않습니다.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setViewMode(viewMode === 'unified' ? 'split' : 'unified')}
              className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 transition"
            >
              {viewMode === 'unified' ? '나란히 보기 (Split)' : '통합 보기 (Unified)'}
            </button>
            <button
              onClick={() => {
                setOriginalText('');
                setModifiedText('');
              }}
              className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-500 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400 transition"
            >
              초기화
            </button>
          </div>
        </div>

        {/* 텍스트 입력 영역 (좌: 원본, 우: 수정본) */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-rose-500"></span>
                <span>원본 텍스트 (Before / 초안)</span>
              </label>
              <span className="text-[11px] text-slate-400 font-mono">
                {originalText.split('\n').length}줄 / {originalText.length}자
              </span>
            </div>
            <textarea
              rows={8}
              value={originalText}
              onChange={(e) => setOriginalText(e.target.value)}
              placeholder="비교할 원본 텍스트를 붙여넣으세요..."
              className="w-full rounded-xl border border-slate-300 bg-white p-3 font-mono text-xs text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-emerald-500"></span>
                <span>수정된 텍스트 (After / 수정본)</span>
              </label>
              <span className="text-[11px] text-slate-400 font-mono">
                {modifiedText.split('\n').length}줄 / {modifiedText.length}자
              </span>
            </div>
            <textarea
              rows={8}
              value={modifiedText}
              onChange={(e) => setModifiedText(e.target.value)}
              placeholder="수정된 텍스트를 붙여넣으세요..."
              className="w-full rounded-xl border border-slate-300 bg-white p-3 font-mono text-xs text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </div>
        </div>

        {/* Diff 변경 요약 통계 */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-slate-50 p-3 border border-slate-200 dark:bg-slate-800/60 dark:border-slate-700 text-xs">
          <div className="flex items-center gap-4">
            <span className="font-bold text-slate-700 dark:text-slate-300">비교 결과 요약:</span>
            <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-bold font-mono">
              + {stats.added}줄 추가
            </span>
            <span className="inline-flex items-center gap-1 text-rose-600 dark:text-rose-400 font-bold font-mono">
              - {stats.removed}줄 삭제
            </span>
          </div>

          <div className="text-slate-400 text-[11px]">
            초록색(+): 새로 추가된 내용 | 붉은색(-): 삭제된 내용
          </div>
        </div>

        {/* Diff 결과 뷰어 */}
        <div className="mt-4 overflow-hidden rounded-2xl border border-slate-300 bg-slate-950 text-slate-200 dark:border-slate-800 font-mono text-xs shadow-inner">
          <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900/90 px-4 py-2 text-[11px] text-slate-400">
            <span>DIFF VIEWER ({viewMode === 'unified' ? 'UNIFIED' : 'SPLIT'})</span>
            <span>{diffLines.length} LINES PROCESSED</span>
          </div>

          <div className="max-h-[500px] overflow-auto divide-y divide-slate-800/40">
            {diffLines.length === 0 ? (
              <div className="py-12 text-center text-slate-500">비교할 텍스트를 입력해주세요.</div>
            ) : (
              diffLines.map((line, idx) => {
                const isAdded = line.type === 'added';
                const isRemoved = line.type === 'removed';

                return (
                  <div
                    key={idx}
                    className={`flex items-start transition-colors ${
                      isAdded
                        ? 'bg-emerald-950/40 text-emerald-300'
                        : isRemoved
                        ? 'bg-rose-950/40 text-rose-300'
                        : 'text-slate-300 hover:bg-slate-900/50'
                    }`}
                  >
                    {/* 줄 번호 영역 */}
                    <div className="flex select-none border-r border-slate-800/80 bg-slate-900/70 text-[10px] text-slate-500">
                      <span className="w-10 py-1 text-right pr-2">
                        {line.leftLineNum ?? ''}
                      </span>
                      <span className="w-10 py-1 text-right pr-2 border-l border-slate-800/60">
                        {line.rightLineNum ?? ''}
                      </span>
                    </div>

                    {/* 기호 (+, -, 공백) */}
                    <div className="w-6 py-1 text-center font-bold select-none opacity-70">
                      {isAdded ? '+' : isRemoved ? '-' : ' '}
                    </div>

                    {/* 텍스트 내용 */}
                    <div className="flex-1 py-1 pr-4 whitespace-pre-wrap break-all">
                      {line.text || ' '}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* 보안 안내 배너 */}
        <div className="mt-6 rounded-xl border border-blue-100 bg-blue-50/70 p-4 text-xs text-blue-900 dark:border-blue-900/40 dark:bg-blue-950/30 dark:text-blue-300 flex items-start gap-3">
          <span className="text-xl">🛡️</span>
          <div>
            <strong className="font-bold">철저한 로컬 보안 보장:</strong>
            <p className="mt-0.5 leading-relaxed">
              본 서비스는 모든 텍스트 비교 로직이 사용자의 웹 브라우저 메모리 안에서만 실행됩니다.
              사내 대외비 문서, 소스코드, 계약서, 과제물을 비교해도 서버나 외부 네트워크로 일절 전송되지 않으므로 안심하고 사용하실 수 있습니다.
            </p>
          </div>
        </div>
      </div>

      <ToolGuideArticle toolId="text-diff" />

      <AdBanner slotId="text-diff-footer" />
    </div>
  );
};
