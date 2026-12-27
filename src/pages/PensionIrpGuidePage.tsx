import { AdBanner } from '../components/common/AdBanner';
import { ToolGuideArticle } from '../components/common/ToolGuideArticle';
import { KnowledgeBreadcrumb } from '../components/common/KnowledgeBreadcrumb';

const PENSION_COMPARISON = [
  {
    item: '가입 대상',
    saving: '누구나 (나이·소득 제한 없음)',
    irp: '소득이 있는 근로자·사업자·프리랜서',
    company: '재직 중인 회사의 근로자 (DB/DC형)',
  },
  {
    item: '세액공제 한도 (연간)',
    saving: '연 600만원까지 공제 대상',
    irp: '연금저축 포함 합산 연 900만원까지',
    company: '회사 적립분 외 DC형 추가납입 시 IRP 한도 합산',
  },
  {
    item: '투자 가능 자산',
    saving: '국내 상장 ETF, 펀드, 리츠 (위험자산 100% 가능)',
    irp: 'ETF·펀드 + 예금·채권 (위험자산 70% 한도)',
    company: 'DB형은 회사 운용 / DC형은 근로자가 직접 운용',
  },
  {
    item: '중도 인출',
    saving: '필요한 금액만 일부 인출 가능 (단, 공제분은 16.5% 기타소득세)',
    irp: '법정 사유(무주택 구입, 전세, 요양 등) 외 부분 인출 불가',
    company: '무주택 주택구입·전세자금 등 법정 사유 시 가능 (DC형)',
  },
];

const TAX_CREDIT_RATES = [
  {
    income: '총급여 5,500만원 이하 (종합소득 4,500만원 이하)',
    rate: '16.5% (지방소득세 포함)',
    maxCredit: '연 900만원 납입 시 최대 148만 5천원 환급',
  },
  {
    income: '총급여 5,500만원 초과 (종합소득 4,500만원 초과)',
    rate: '13.2% (지방소득세 포함)',
    maxCredit: '연 900만원 납입 시 최대 118만 8천원 환급',
  },
];

export const PensionIrpGuidePage = () => {
  return (
    <div className="space-y-8">
      <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-8">
        <div>
          <KnowledgeBreadcrumb subCategory="경제 / 주식" title="연금저축·IRP·퇴직연금(DB/DC)" />
          <header className="border-b border-slate-100 pb-5 dark:border-slate-800">
            <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
              PENSION &amp; RETIREMENT TAX GUIDE • 읽는 시간 약 5분
            </span>
            <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              연금저축·IRP·퇴직연금(DB/DC) 한눈에 비교
            </h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              연말정산 시즌마다 빠지지 않는 연금저축펀드와 IRP, 그리고 입사 시 고르게 되는 퇴직연금 DB형과 DC형까지—이름이 비슷해 헷갈리는 3가지 절세 연금 계좌의 핵심 차이와 추천 조합 순서를 정리했습니다.
            </p>
          </header>
        </div>

        {/* 1. 3종 계좌 비교표 */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            1. 연금저축 · IRP · 퇴직연금 핵심 비교
          </h2>
          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                <tr>
                  <th className="px-4 py-3 font-bold">구분</th>
                  <th className="px-4 py-3 font-bold text-indigo-700 dark:text-indigo-400">연금저축펀드</th>
                  <th className="px-4 py-3 font-bold text-emerald-700 dark:text-emerald-400">개인형 IRP</th>
                  <th className="px-4 py-3 font-bold">회사 퇴직연금</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                {PENSION_COMPARISON.map((row) => (
                  <tr key={row.item} className="bg-white dark:bg-slate-900">
                    <td className="px-4 py-3 font-bold text-slate-900 dark:text-white whitespace-nowrap">{row.item}</td>
                    <td className="px-4 py-3 text-slate-700 dark:text-slate-300">{row.saving}</td>
                    <td className="px-4 py-3 text-slate-700 dark:text-slate-300">{row.irp}</td>
                    <td className="px-4 py-3 text-slate-600 dark:text-slate-400">{row.company}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 2. 연말정산 세액공제 한도 */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            2. 연말정산 세액공제, 얼마나 돌려받을 수 있을까?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {TAX_CREDIT_RATES.map((item) => (
              <div
                key={item.income}
                className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-5 dark:border-emerald-900/50 dark:bg-emerald-950/20 space-y-2"
              >
                <div className="text-xs font-bold text-emerald-700 dark:text-emerald-400">{item.income}</div>
                <div className="text-xl font-extrabold text-slate-900 dark:text-white">{item.rate}</div>
                <p className="text-xs text-slate-600 dark:text-slate-300">{item.maxCredit}</p>
              </div>
            ))}
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            ※ 연금저축과 IRP를 합산해 연간 최대 1,800만원까지 납입할 수 있으며, 이 중 세액공제 혜택이 적용되는 한도는 최대 900만원(연금저축 단독은 600만원)입니다.
          </p>
        </section>

        {/* 3. DB형 vs DC형 선택 기준 & 납입 순서 */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-800/40 space-y-2">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              🏢 퇴직연금 DB형 vs DC형, 뭐가 유리할까?
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              <strong>DB형(확정급여형)</strong>은 퇴직 직전 3개월 평균임금 × 근속연수로 퇴직금이 정해지므로, <strong>임금 상승률이 높고 장기근속할 예정</strong>이라면 유리합니다. 반면 <strong>DC형(확정기여형)</strong>은 매년 연봉의 1/12을 내 계좌에 넣어 직접 굴리는 방식이므로, <strong>이직이 잦거나 ETF 등 투자 수익률을 높이고 싶은 분</strong>에게 적합합니다.
            </p>
          </div>
          <div className="rounded-2xl border border-indigo-200 bg-indigo-50/60 p-5 dark:border-indigo-900/50 dark:bg-indigo-950/20 space-y-2">
            <h2 className="text-base font-bold text-indigo-900 dark:text-indigo-200">
              💡 사회초년생 추천 절세 계좌 순서
            </h2>
            <ol className="list-decimal list-inside space-y-1 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              <li>비상금·단기 자금은 유동성이 좋은 <strong>중개형 ISA(3년 만기)</strong> 우선 활용</li>
              <li>노후·연말정산용은 중도 인출이 유연한 <strong>연금저축펀드(연 600만원)</strong> 먼저 채우기</li>
              <li>여유가 더 있다면 <strong>IRP에 300만원 추가 납입</strong>해 세액공제 900만원 풀한도 달성</li>
            </ol>
          </div>
        </section>
      </article>

      <AdBanner />
      <ToolGuideArticle toolId="pension-irp-guide" />
    </div>
  );
};
