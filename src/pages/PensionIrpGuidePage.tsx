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
              연금저축·IRP·퇴직연금(DB/DC) 한눈에 비교: 13월의 월급과 노후를 동시에
            </h1>
            <p className="mt-3 text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 leading-7">
              연말정산 시즌이 다가오면 직장인들 사이에서 가장 많이 오르내리는 키워드가 바로 ‘연금저축’과 ‘IRP’입니다. 여기에 회사에 입사할 때 인사팀에서 선택하라는 퇴직연금 DB형과 DC형까지 더해지면 이름이 비슷해 머리가 지끈거리기 마련이죠. 하지만 이 세 가지 계좌의 구조와 세액공제 한도만 제대로 이해해도 매년 연말정산에서 최대 148만 5,000원을 확정적으로 돌려받으면서 노후 자산까지 굴릴 수 있습니다.
            </p>
          </header>
        </div>

        {/* 1. 연금저축 vs IRP vs 퇴직연금 */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            1. 연금저축펀드와 개인형 IRP, 뭐가 다를까?
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            <strong>연금저축펀드</strong>는 소득이 없는 학생이나 주부까지 대한민국 국민이라면 누구나 가입할 수 있고, 계좌 안에서 국내 상장 ETF나 펀드, 리츠 같은 위험자산에 100%까지 자유롭게 투자할 수 있습니다. 가장 큰 장점은 유연성입니다. 살다가 갑자기 큰돈이 필요해지면 계좌를 통째로 깨지 않고 필요한 금액만 일부 인출할 수 있으며, 세액공제를 받지 않은 원금은 세금 없이 꺼내 쓸 수도 있습니다(단, 세액공제를 받은 금액과 수익을 55세 이전에 인출하면 16.5%의 기타소득세가 부과됩니다).
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            반면 <strong>개인형 IRP(개인형 퇴직연금)</strong>는 근로자나 사업자, 프리랜서처럼 소득이 있는 사람만 가입할 수 있는 퇴직연금 성격의 계좌입니다. 이직하거나 퇴직할 때 받는 퇴직금을 이 계좌로 수령해 세금을 미루는 용도로도 쓰입니다. 연금저축과 달리 위험자산 투자 비중이 최대 70%로 제한되어 나머지 30%는 예금이나 채권 같은 안전자산으로 채워야 하며, 무주택자의 주택 구입·전세자금 마련·요양 등 법으로 정한 사유가 아니면 <strong>중도 일부 인출이 불가능하고 전액 해지</strong>만 해야 한다는 점을 꼭 유념해야 합니다.
          </p>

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

        {/* 2. 연말정산 세액공제 계산 */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            2. 연말정산 세액공제, 실제로 얼마나 돌려받을까?
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            세액공제 한도는 연금저축 단독으로 <strong>연 600만 원</strong>, IRP와 합산하면 <strong>연 최대 900만 원</strong>까지 인정됩니다. 돌려받는 비율(세액공제율)은 소득 구간에 따라 갈립니다. 직전 연도 총급여가 <strong>5,500만 원 이하(종합소득 4,500만 원 이하)라면 지방소득세 포함 16.5%</strong>를 돌려받아, 900만 원을 꽉 채워 넣었을 때 무려 <strong>148만 5,000원</strong>을 환급받습니다. 총급여가 <strong>5,500만 원을 초과한다면 13.2%</strong>가 적용되어 900만 원 납입 시 <strong>118만 8,000원</strong>을 절세할 수 있습니다. 투자 수익이 아직 나지 않았는데도 계좌에 돈을 넣는 것만으로 연 13.2~16.5%의 확정 수익을 얻는 셈입니다.
          </p>
        </section>

        {/* 3. 퇴직연금 DB형 vs DC형 */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            3. 회사 퇴직연금 DB형 vs DC형, 나에게 유리한 선택은?
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            회사에서 가입해 주는 퇴직연금은 크게 DB형과 DC형으로 나뉩니다. <strong>DB형(확정급여형)</strong>은 회사가 적립금을 운용하고, 근로자는 퇴직할 때 ‘퇴직 직전 3개월 평균임금 × 근속연수’로 정해진 퇴직금을 받습니다. 따라서 임금피크제 적용 전까지 연봉 상승률이 높고 한 직장에 오래 다닐 계획이라면 DB형이 유리합니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            반면 <strong>DC형(확정기여형)</strong>은 회사가 매년 내 연간 임금 총액의 1/12 이상을 내 퇴직연금 계좌에 넣어주면 근로자가 직접 ETF나 펀드, 예금으로 굴리는 방식입니다. 이직이 잦거나 향후 임금 상승률보다 내 투자 수익률이 더 높을 것이라고 자신한다면 DC형을 선택해 직접 자산을 불리는 편이 유리할 수 있습니다. 다만 한 번 DB에서 DC로 전환하면 다시 DB로 돌아갈 수 없는 회사가 대부분이므로 신중히 결정해야 합니다.
          </p>
        </section>

        {/* 4. 사회초년생 추천 순서 */}
        <section className="rounded-2xl border border-indigo-200 bg-indigo-50/60 p-5 sm:p-6 dark:border-indigo-900/50 dark:bg-indigo-950/20 space-y-3">
          <h2 className="text-base sm:text-lg font-bold text-indigo-900 dark:text-indigo-200">
            4. 사회초년생을 위한 현실적인 절세 계좌 납입 순서
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            사회초년생이 무턱대고 연금 계좌에 돈을 전부 묶어두면 결혼 자금이나 전세 보증금이 필요할 때 16.5%의 세금을 물고 중도 해지하는 실수를 범하기 쉽습니다. 따라서 3~5년 안에 쓸 가능성이 있는 자금은 의무 가입기간이 3년으로 짧고 원금 인출이 자유로운 <strong>중개형 ISA</strong>에 먼저 모으고, 노후와 연말정산용 자금은 중도 일부 인출이 유연한 <strong>연금저축펀드(연 600만 원)</strong>부터 채운 뒤, 여전히 여유가 남을 때 <strong>IRP에 나머지 300만 원을 추가 납입</strong>해 900만 원 풀한도를 맞추는 순서가 가장 안전하고 효율적입니다.
          </p>
        </section>
      </article>

      <AdBanner />
      <ToolGuideArticle toolId="pension-irp-guide" />
    </div>
  );
};
