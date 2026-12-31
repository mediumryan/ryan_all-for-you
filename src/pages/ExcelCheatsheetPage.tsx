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
      <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-8">
        <div>
          <KnowledgeBreadcrumb subCategory="기초 실무" title="엑셀 필수 함수 & 단축키 치트시트" />
          <header className="border-b border-slate-100 pb-5 dark:border-slate-800">
            <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              EXCEL FUNCTIONS &amp; SHORTCUTS CHEATSHEET • 읽는 시간 약 5분
            </span>
            <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              엑셀 필수 함수 &amp; 실무 단축키 치트시트
            </h1>
            <p className="mt-2 text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
              직장인에게 엑셀은 단순한 표 계산 도구를 넘어, 하루의 퇴근 시간을 결정짓는 핵심 업무 무기입니다. 수백 개에 달하는 엑셀 함수를 모두 외울 필요는 없지만, 데이터를 불러오고 조건에 맞게 집계하며 지저분한 원본을 다듬는 8가지 핵심 함수와 몇 가지 단축키만 손에 익혀도 반복 작업에 쓰던 시간을 절반 이하로 줄일 수 있습니다. 아래 검색 도구로 필요한 수식을 바로 복사하고, 이어지는 실무 해설을 통해 현장에서 가장 자주 발생하는 오류와 해결법까지 함께 확인해 보세요.
            </p>
          </header>
        </div>

        {/* 검색 및 필터 */}
        <section aria-label="엑셀 함수 검색 및 복사">
          <div className="flex flex-col sm:flex-row gap-3">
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
          <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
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
        </section>

        {/* 서술형 섹션 1: 왜 조회와 조건 집계가 실무의 80%를 차지할까? */}
        <section className="space-y-3.5 pt-2">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            1. 데이터 매칭과 조건 집계가 실무 엑셀의 80%를 차지하는 이유
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            실제 회사에서 마주하는 엑셀 파일은 대부분 두 가지 형태입니다. 하나는 사내 ERP나 쇼핑몰 어드민에서 내려받은 수천 줄짜리 원본 데이터(Raw Data)이고, 다른 하나는 팀장님이나 유관 부서에 보고하기 위해 만든 요약 보고서입니다. 실무자의 작업은 결국 원본 데이터에서 필요한 값만 정확히 끌어와(Lookup) 원하는 기준대로 묶어 더하는(Aggregation) 과정의 반복입니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            이때 가장 널리 쓰이는 함수가 VLOOKUP과 XLOOKUP입니다. VLOOKUP은 오랫동안 표준처럼 쓰였지만 치명적인 약점이 있습니다. 기준 열이 항상 범위의 맨 왼쪽에 있어야 하고, 중간에 열이 하나 추가되거나 삭제되면 가져올 열 번호(3, 4 등)가 어긋나 엉뚱한 값이 들어옵니다. 반면 최신 엑셀과 Google 스프레드시트에서 지원하는 XLOOKUP은 찾을 범위와 반환할 범위를 따로 지정하기 때문에 왼쪽 열 조회도 가능하고, 열 구조가 바뀌어도 수식이 깨지지 않습니다. 다만 거래처나 구버전 오피스를 쓰는 동료와 파일을 주고받을 때는 호환성을 위해 VLOOKUP을 써야 하는 경우가 여전히 많습니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            한편, 부서별·월별 매출이나 지출을 집계할 때 일일이 자동 필터를 걸어 하단 상태 표시줄의 합계를 받아 적는 분들도 적지 않습니다. 하지만 원본 데이터가 한 줄만 수정되어도 보고서 숫자를 처음부터 다시 확인해야 하므로 실수가 생기기 쉽습니다. SUMIFS와 COUNTIFS를 한 번 걸어 두면 원본 시트에 새 데이터를 붙여 넣는 즉시 보고서 숫자가 자동으로 갱신되므로, 월말 정산이나 주간 보고의 정확도와 속도가 완전히 달라집니다.
          </p>
        </section>

        {/* 서술형 섹션 2: 실무에서 가장 자주 터지는 함수 오류와 함정 */}
        <section className="space-y-3.5">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            2. VLOOKUP FALSE 누락부터 숨은 공백까지: 자주 겪는 실무 함정
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            엑셀 초보자가 가장 크게 당황하는 순간은 수식 에러가 나지 않았는데도 결과값이 틀렸을 때입니다. 대표적인 사례가 VLOOKUP의 마지막 인자인 일치 옵션을 비워 두거나 생략하는 실수입니다. 네 번째 인자를 생략하면 엑셀은 기본값인 TRUE(유사 일치)로 작동해, 찾는 값이 없을 때 에러를 내는 대신 가장 비슷한 엉뚱한 행의 값을 가져와 버립니다. 숫자가 정상적으로 출력되니 틀렸다는 사실조차 모른 채 보고서를 올리는 대형 사고로 이어지기 쉽습니다. 따라서 VLOOKUP을 쓸 때는 무조건 마지막에 FALSE 또는 0을 입력하는 습관을 들여야 합니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            두 번째로 흔한 함정은 눈으로 보기에는 똑같은 글자인데 #N/A 오류가 뜨며 매칭이 안 되는 경우입니다. 외부 웹사이트나 사내 시스템에서 복사해 온 데이터에는 앞뒤에 보이지 않는 공백이나 줄바꿈, 혹은 일반 스페이스와 다른 특수 공백 문자(CHAR(160))가 섞여 있는 일이 잦습니다. 이때 TRIM 함수로 불필요한 여백을 정리하고, 그래도 해결되지 않으면 <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs dark:bg-slate-800">SUBSTITUTE(A2, CHAR(160), " ")</code>를 함께 감싸 특수 공백까지 일반 공백으로 치환한 뒤 TRIM을 적용하면 깔끔하게 매칭됩니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            마지막으로 IFERROR 함수는 보고서 표를 깔끔하게 만드는 데 매우 유용하지만 남용은 금물입니다. 수식 전체를 IFERROR로 덮어두면 실제로 참조 범위가 밀렸거나 오타가 나서 발생한 #REF!, #NAME? 오류까지 모두 "-"나 0으로 가려버리기 때문입니다. 수식을 처음 작성할 때는 에러가 그대로 보이게 두어 로직을 검증하고, 모든 값이 정상 동작하는 것을 확인한 뒤에 마지막 단계에서 IFERROR를 씌우는 것이 안전합니다. 또한 계약 만료일이나 정기 결제일을 계산할 때는 365일을 단순 더하기보다 윤년과 월별 일수 차이를 정확히 반영하는 EDATE 함수를 활용해야 하루 이틀의 날짜 오차를 막을 수 있습니다.
          </p>
        </section>

        {/* 단축키 치트시트 테이블 */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            3. 칼퇴를 부르는 엑셀 실무 단축키 (Windows / Mac)
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            마우스와 키보드를 오가는 시간이 줄어들수록 작업의 몰입도가 올라갑니다. 특히 수식을 아래로 복사할 때 기준 범위가 밀리지 않도록 F4 키로 절대참조($)를 고정하는 습관, 그리고 수식이 포함된 셀을 다른 보고서로 옮길 때 서식이 깨지지 않게 '값만 붙여넣기(Ctrl+Alt+V → V)'를 쓰는 습관만 몸에 배어도 작업 속도가 눈에 띄게 빨라집니다.
          </p>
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

        {/* 마무리 섹션 */}
        <section className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-5 dark:border-emerald-900/50 dark:bg-emerald-950/20 space-y-2">
          <h2 className="text-base font-bold text-emerald-900 dark:text-emerald-200">
            4. 오늘부터 바로 적용하는 엑셀 실무 습관
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            엑셀 실력은 한 번에 어려운 매크로를 배우는 데서 오지 않습니다. 오늘 작성하는 시트에서 마우스 드래그 대신 <code className="rounded bg-white/80 px-1.5 py-0.5 font-mono text-xs dark:bg-slate-800">Ctrl + Shift + 방향키</code>로 범위를 잡아보고, 매월 반복하던 수작업 합계 하나를 SUMIFS로 바꿔 보는 작은 시도에서 시작됩니다. 자주 쓰는 수식 패턴을 이 페이지에서 복사해 나만의 업무 템플릿에 하나씩 쌓아두면, 어떤 데이터가 주어져도 당황하지 않고 빠르게 결론을 뽑아내는 실무자로 성장할 수 있습니다.
          </p>
        </section>
      </article>

      <ToolGuideArticle toolId="excel-cheatsheet" />
      <AdBanner slotId="excel-cheatsheet-footer" />
    </div>
  );
};
