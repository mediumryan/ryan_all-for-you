import { AdBanner } from '../components/common/AdBanner';
import { ToolGuideArticle } from '../components/common/ToolGuideArticle';
import { KnowledgeBreadcrumb } from '../components/common/KnowledgeBreadcrumb';

const ACCOUNT_COMPARISON = [
  {
    item: '과세 방식',
    normal: '배당·매매차익 각각 15.4% 원천징수 (손익통산 불가)',
    isa: '만기·해지 시 순이익 합산 후 비과세 한도 초과분만 9.9% 분리과세',
  },
  {
    item: '비과세 한도',
    normal: '없음 (국내 상장 해외 ETF 매매차익도 15.4%)',
    isa: '일반형 200만원 / 서민형(총급여 5천만원 이하 등) 400만원',
  },
  {
    item: '손익통산',
    normal: '불가능 (A에서 300만원 벌고 B에서 200만원 잃어도 300만원에 과세)',
    isa: '가능 (순이익 100만원에 대해서만 비과세 한도 적용)',
  },
  {
    item: '납입 한도',
    normal: '제한 없음',
    isa: '연간 2,000만원 (최대 총 1억원, 미사용 한도 이월 가능)',
  },
  {
    item: '의무 가입기간',
    normal: '없음 (언제든 출금 가능)',
    isa: '최소 3년 (원금 범위 내 중도 인출은 가능)',
  },
];

export const IsaEtfGuidePage = () => {
  return (
    <div className="space-y-8">
      <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-8">
        <div>
          <KnowledgeBreadcrumb subCategory="경제 / 주식" title="ISA 계좌 & ETF 절세 가이드" />
          <header className="border-b border-slate-100 pb-5 dark:border-slate-800">
            <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              ISA &amp; ETF TAX-SAVING GUIDE • 읽는 시간 약 5분
            </span>
            <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              사회초년생 ISA 계좌 &amp; ETF 절세 가이드: 같은 수익도 세금이 다른 이유
            </h1>
            <p className="mt-3 text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 leading-7">
              재테크를 시작하면서 많은 분들이 “어떤 종목을 사야 돈을 벌까”에만 집중합니다. 하지만 투자의 최종 성적표는 세후 수익률로 결정됩니다. 똑같은 미국 S&amp;P500 ETF나 국내 배당주를 사더라도 일반 위탁계좌에 담느냐, 아니면 ‘만능 절세 통장’으로 불리는 중개형 ISA 계좌에 담느냐에 따라 나중에 내야 할 세금이 몇 배씩 차이 나기 때문입니다. 사회초년생이 첫 투자 계좌로 ISA를 먼저 열어야 하는 이유와 ETF 선택 기준을 차근차근 짚어보겠습니다.
            </p>
          </header>
        </div>

        {/* 1. 일반 계좌 vs 중개형 ISA */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            1. 일반 계좌와 중개형 ISA, 무엇이 그렇게 다를까?
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            일반 증권 계좌에서 국내 상장 해외 ETF(예: TIGER 미국S&amp;P500, KODEX 미국나스닥100)를 매매하거나 배당금을 받으면, 수익이 발생할 때마다 <strong>15.4%의 배당소득세</strong>가 자동으로 원천징수됩니다. 더 억울한 점은 ‘손익통산’이 되지 않는다는 것입니다. 예를 들어 A ETF에서 300만 원을 벌고 B 펀드에서 200만 원을 잃어 실제 내 손에 쥔 순이익은 100만 원뿐인데도, 일반 계좌에서는 수익이 난 300만 원 전체에 대해 15.4%인 46만 2,000원을 세금으로 떼어갑니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            반면 <strong>중개형 ISA(개인종합자산관리계좌)</strong>는 계좌 안의 모든 이익과 손실을 합산한 ‘순이익’을 기준으로 세금을 계산합니다. 게다가 순이익 중 <strong>일반형은 200만 원, 서민형(직전 연도 총급여 5,000만 원 이하 등)은 400만 원까지 전액 비과세</strong> 혜택을 줍니다. 비과세 한도를 초과하는 수익에 대해서도 일반 세율(15.4%)보다 훨씬 낮은 <strong>9.9% 분리과세</strong>로 종결되므로 금융소득종합과세 걱정까지 덜 수 있습니다.
          </p>

          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                <tr>
                  <th className="px-4 py-3 font-bold w-32">구분</th>
                  <th className="px-4 py-3 font-bold">일반 위탁계좌</th>
                  <th className="px-4 py-3 font-bold text-emerald-700 dark:text-emerald-400">중개형 ISA 계좌</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                {ACCOUNT_COMPARISON.map((row) => (
                  <tr key={row.item} className="bg-white dark:bg-slate-900">
                    <td className="px-4 py-3 font-bold text-slate-900 dark:text-white">{row.item}</td>
                    <td className="px-4 py-3 text-slate-600 dark:text-slate-300">{row.normal}</td>
                    <td className="px-4 py-3 font-medium text-slate-800 dark:text-slate-100">{row.isa}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 2. 숫자로 보는 절세 효과 */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            2. 숫자로 확인하는 손익통산과 과세이연의 위력
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            실제 사례로 계산해 보면 차이가 더욱 선명해집니다. 3년 동안 국내 상장 미국 ETF에서 <strong>750만 원의 수익</strong>을 내고, 다른 상품에서 <strong>150만 원의 손실</strong>이 발생해 최종 순이익이 <strong>600만 원</strong>이라고 가정해 보겠습니다. 일반 계좌에서는 손실을 전혀 인정해 주지 않으므로 수익 750만 원에 15.4%를 곱한 <strong>1,155,000원</strong>을 세금으로 내야 합니다. 하지만 서민형 중개형 ISA에서는 손실을 뺀 순이익 600만 원 중 400만 원을 비과세로 공제받고, 나머지 200만 원에 대해서만 9.9%를 적용해 세금이 단 <strong>198,000원</strong>으로 줄어듭니다. 같은 투자를 하고도 약 95만 원 이상의 현금을 아끼는 셈입니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            여기에 더해 <strong>‘과세이연’</strong> 효과도 큽니다. 일반 계좌는 배당금을 받거나 ETF를 팔 때마다 세금을 바로 떼어가지만, ISA는 계좌를 해지할 때까지 세금을 내지 않고 그 돈까지 그대로 재투자해 복리 효과를 극대화할 수 있습니다.
          </p>
        </section>

        {/* 3. 국내 상장 ETF vs 미국 직투 ETF & 주의사항 */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            3. 국내 상장 ETF vs 미국 직투 ETF, 어떻게 나눠 담을까?
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            많은 분들이 헷갈려 하는 부분 중 하나가 바로 “미국 주식 직투(SPY, VOO, QQQ 등)를 ISA에서 살 수 있느냐”입니다. 결론부터 말씀드리면 <strong>중개형 ISA에서는 미국 증시에 직접 상장된 해외 주식·ETF는 매수할 수 없습니다.</strong> 대신 한국 증시에 상장된 해외지수 추종 ETF(예: TIGER·KODEX 미국S&amp;P500, 미국배당다우존스 등)와 국내 주식, 채권형 ETF를 원화로 편하게 거래할 수 있습니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            그렇다면 전략은 명확해집니다. 연간 2,000만 원(최대 1억 원) 한도가 주어지는 중개형 ISA에는 매매차익과 배당에 15.4%가 붙는 <strong>국내 상장 해외 ETF나 고배당주</strong>를 우선적으로 담아 비과세·저율과세 혜택을 최대한 챙기는 것이 유리합니다. 반면 미국 직투 ETF는 연간 250만 원까지 매매차익 양도소득세 기본공제가 적용되므로, ISA 납입 한도를 모두 채웠거나 달러 자산을 직접 보유하고 싶은 투자자가 병행하는 것이 합리적입니다.
          </p>
        </section>

        {/* 4. 가입 팁 */}
        <section className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-5 sm:p-6 dark:border-emerald-900/50 dark:bg-emerald-950/20 space-y-3">
          <h2 className="text-base sm:text-lg font-bold text-emerald-900 dark:text-emerald-200">
            4. 지금 당장 큰돈이 없어도 계좌부터 만들어야 하는 이유
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            ISA의 세제 혜택을 온전히 누리려면 <strong>최소 3년의 의무 가입기간</strong>을 채워야 합니다. 다만 가입 기간 중에 급전이 필요할 때는 자신이 납입한 원금 범위 내에서 세금 추징 없이 중도 인출이 가능하며, 매년 쓰지 않은 납입 한도(연 2,000만 원)는 다음 해로 이월됩니다. 따라서 당장 투자할 여유 자금이 10만 원밖에 없더라도 하루빨리 중개형 ISA 계좌를 개설해 3년 만기 시계를 먼저 돌려놓는 것이 사회초년생에게 가장 영리한 출발점입니다.
          </p>
        </section>
      </article>

      <AdBanner />
      <ToolGuideArticle toolId="isa-etf-guide" />
    </div>
  );
};
