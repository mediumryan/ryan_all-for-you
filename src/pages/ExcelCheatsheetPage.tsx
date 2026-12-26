import { useState, useMemo } from 'react';
import { AdBanner } from '../components/common/AdBanner';
import { ToolGuideArticle } from '../components/common/ToolGuideArticle';
import { KnowledgeBreadcrumb } from '../components/common/KnowledgeBreadcrumb';

interface ExcelFunctionItem {
  name: string;
  category: 'lookup' | 'sum' | 'logic' | 'text';
  categoryLabel: string;
  formula: string;
  summary: string;
  example: string;
}

const EXCEL_FUNCTIONS: ExcelFunctionItem[] = [
  {
    name: 'XLOOKUP',
    category: 'lookup',
    categoryLabel: '조회·매칭',
    formula: '=XLOOKUP(찾을값, 찾을범위, 반환범위, "없음")',
    summary: 'VLOOKUP의 진화형. 열 번호를 셀 필요 없고 왼쪽 열 조회·오류 시 기본값 지정까지 한 번에 처리합니다.',
    example: '=XLOOKUP(A2, 직원명단!A:A, 직원명단!C:C, "미등록")',
  },
  {
    name: 'VLOOKUP',
    category: 'lookup',
    categoryLabel: '조회·매칭',
    formula: '=VLOOKUP(찾을값, 전체표범위, 가져올열번호, FALSE)',
    summary: '구버전 엑셀 호환용 필수 조회 함수. 마지막 인자에 반드시 FALSE(또는 0)를 넣어야 정확히 일치하는 값을 찾습니다.',
    example: '=VLOOKUP(A2, $D$2:$F$100, 3, FALSE)',
  },
  {
    name: 'SUMIFS',
    category: 'sum',
    categoryLabel: '조건부 합계·개수',
    formula: '=SUMIFS(합계범위, 조건범위1, 조건1, 조건범위2, 조건2)',
    summary: '여러 조건을 동시에 만족하는 행들의 합계를 구합니다. 부서별·월별 매출/비용 집계에 가장 많이 씁니다.',
    example: '=SUMIFS(C:C, A:A, "마케팅팀", B:B, ">=2026-12-01")',
  },
  {
    name: 'COUNTIFS',
    category: 'sum',
    categoryLabel: '조건부 합계·개수',
    formula: '=COUNTIFS(조건범위1, 조건1, 조건범위2, 조건2)',
    summary: '여러 조건을 모두 충족하는 셀의 개수를 셉니다. 근태 확인, 등급별 인원 파악에 필수입니다.',
    example: '=COUNTIFS(B:B, "완료", C:C, ">=100000")',
  },
  {
    name: 'IFERROR',
    category: 'logic',
    categoryLabel: '논리·오류 처리',
    formula: '=IFERROR(수식, "-")',
    summary: '#N/A, #DIV/0! 등 보기 싫은 엑셀 에러 대신 깔끔한 대체 문구("-")나 0을 표시합니다.',
    example: '=IFERROR(B2/C2, 0)',
  },
  {
    name: 'TEXT',
    category: 'text',
    categoryLabel: '날짜·텍스트 가공',
    formula: '=TEXT(날짜또는숫자, "yyyy-mm-dd")',
    summary: '날짜에서 요일을 뽑거나("aaa"), 숫자를 천단위 콤마 문자열("#,##0")로 깔끔하게 변환합니다.',
    example: '=TEXT(A2, "yyyy-mm-dd (aaa)")',
  },
  {
    name: 'TRIM & CLEAN',
    category: 'text',
    categoryLabel: '날짜·텍스트 가공',
    formula: '=TRIM(A2)',
    summary: '외부 시스템에서 복사해 온 데이터 앞뒤의 숨은 공백을 제거해 VLOOKUP 매칭 오류를 막아줍니다.',
    example: '=TRIM(SUBSTITUTE(A2, CHAR(160), " "))',
  },
  {
    name: 'EDATE',
    category: 'text',
    categoryLabel: '날짜·텍스트 가공',
    formula: '=EDATE(시작일, 개월수)',
    summary: '계약 시작일로부터 N개월 뒤 만료일(예: 12개월 뒤, 24개월 뒤)을 정확히 계산합니다.',
    example: '=EDATE(A2, 12)-1',
  },
];

const SHORTCUTS = [
  { action: '표 전체 자동 필터 켜기/끄기', win: 'Ctrl + Shift + L', mac: '⌘ + Shift + F' },
  { action: '데이터 끝 셀까지 한 번에 선택', win: 'Ctrl + Shift + 방향키', mac: '⌘ + Shift + 방향키' },
  { action: '현재 셀 안에 줄바꿈 입력', win: 'Alt + Enter', mac: '⌥ + Control + Return' },
  { action: '수식 내 절대참조($) 전환', win: 'F4', mac: '⌘ + T (또는 Fn + F4)' },
  { action: '오늘 날짜 즉시 입력', win: 'Ctrl + ;', mac: '⌘ + ;' },
  { action: '선택 영역 합계(SUM) 자동 완성', win: 'Alt + =', mac: '⌘ + Shift + T' },
  { action: '셀 서식 창 열기', win: 'Ctrl + 1', mac: '⌘ + 1' },
  { action: '값만 골라 붙여넣기', win: 'Ctrl + Alt + V → V', mac: '⌘ + Control + V' },
];

export const ExcelCheatsheetPage = () => {
  const [query, setQuery] = useState<string>('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [copiedFormula, setCopiedFormula] = useState<string | null>(null);

  const filteredFunctions = useMemo(() => {
    const q = query.trim().toLowerCase();
    return EXCEL_FUNCTIONS.filter((item) => {
      if (categoryFilter !== 'all' && item.category !== categoryFilter) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.formula.toLowerCase().includes(q)
      );
    });
  }, [query, categoryFilter]);

  const handleCopy = (name: string, formula: string) => {
    navigator.clipboard.writeText(formula);
    setCopiedFormula(name);
    setTimeout(() => setCopiedFormula(null), 1500);
  };

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <KnowledgeBreadcrumb subCategory="기초 실무" title="엑셀 필수 함수 & 단축키 치트시트" />
        <div>
          <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
            EXCEL FUNCTIONS &amp; SHORTCUTS CHEATSHEET
          </span>
          <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
            엑셀 필수 함수 &amp; 실무 단축키 치트시트
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            업무 중 헷갈리는 엑셀 핵심 함수 수식을 원클릭 복사하고, 윈도우·맥 실무 단축키를 한눈에 확인하세요.
          </p>
        </div>

        {/* 검색 및 필터 */}
        <div className="mt-6 flex flex-col sm:flex-row gap-3">
          <div className="flex-1">
            <label htmlFor="excel-search" className="sr-only">
              엑셀 함수 검색
            </label>
            <input
              id="excel-search"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="함수명 또는 용도 검색 (예: XLOOKUP, 합계, 오류, 날짜...)"
              className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-4 py-2 text-base sm:text-sm text-slate-900 focus:border-emerald-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            {[
              { key: 'all', label: '전체' },
              { key: 'lookup', label: '조회·매칭' },
              { key: 'sum', label: '조건 합계' },
              { key: 'logic', label: '오류 처리' },
              { key: 'text', label: '날짜·텍스트' },
            ].map((cat) => (
              <button
                key={cat.key}
                type="button"
                onClick={() => setCategoryFilter(cat.key)}
                className={`min-h-[40px] rounded-xl px-3 text-xs font-bold border transition ${
                  categoryFilter === cat.key
                    ? 'border-emerald-600 bg-emerald-600 text-white'
                    : 'border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div aria-live="polite" className="sr-only">
          {copiedFormula ? `${copiedFormula} 수식이 복사되었습니다.` : ''}
        </div>

        {/* 함수 카드 목록 */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredFunctions.map((fn) => (
            <div
              key={fn.name}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/50 p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-800/30"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-base font-black font-mono text-emerald-700 dark:text-emerald-400">
                      {fn.name}
                    </span>
                    <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                      {fn.categoryLabel}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(fn.name, fn.formula)}
                    className="rounded-lg bg-white border border-slate-200 px-2.5 py-1 text-[11px] font-bold text-slate-700 hover:bg-emerald-50 hover:text-emerald-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 transition"
                  >
                    {copiedFormula === fn.name ? '✅ 복사됨' : '📋 수식 복사'}
                  </button>
                </div>

                <p className="mt-2 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {fn.summary}
                </p>
              </div>

              <div className="mt-3 space-y-1.5">
                <div className="rounded-xl bg-slate-900 px-3 py-2 font-mono text-[11px] text-emerald-300 overflow-x-auto">
                  {fn.formula}
                </div>
                <div className="text-[11px] text-slate-500 font-mono truncate">
                  예시: {fn.example}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 단축키 치트시트 테이블 */}
        <section className="mt-8">
          <h2 className="text-base font-bold text-slate-900 dark:text-white mb-3">
            ⌨️ 칼퇴를 부르는 엑셀 실무 단축키 (Windows / Mac)
          </h2>
          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-50 text-slate-700 dark:bg-slate-800/80 dark:text-slate-200">
                <tr>
                  <th scope="col" className="px-4 py-3 font-bold">작업 내용</th>
                  <th scope="col" className="px-4 py-3 font-bold">Windows 단축키</th>
                  <th scope="col" className="px-4 py-3 font-bold">Mac 단축키</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-600 dark:text-slate-300">
                {SHORTCUTS.map((sc) => (
                  <tr key={sc.action}>
                    <td className="px-4 py-2.5 font-semibold text-slate-900 dark:text-white">{sc.action}</td>
                    <td className="px-4 py-2.5 font-mono text-xs">{sc.win}</td>
                    <td className="px-4 py-2.5 font-mono text-xs">{sc.mac}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      <ToolGuideArticle toolId="excel-cheatsheet" />
      <AdBanner slotId="excel-cheatsheet-footer" />
    </div>
  );
};
