import { AdBanner } from '../components/common/AdBanner';
import { ToolGuideArticle } from '../components/common/ToolGuideArticle';
import { KnowledgeBreadcrumb } from '../components/common/KnowledgeBreadcrumb';

export const DividendBasicsGuidePage = () => {
  return (
    <div className="space-y-8">
      <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-8">
        <div>
          <KnowledgeBreadcrumb subCategory="경제 / 주식" title="배당주 투자 기초: 배당기준일·배당락일" />
          <header className="border-b border-slate-100 pb-5 dark:border-slate-800">
            <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
              DIVIDEND INVESTING BASICS • 읽는 시간 약 5분
            </span>
            <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              배당주 투자 기초: 배당기준일·배당락일·배당세금까지 한 번에
            </h1>
            <p className="mt-3 text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 leading-7">
              매달 혹은 매년 통장에 따박따박 현금이 꽂히는 배당주 투자는 변동성이 큰 주식시장에서 든든한 버팀목이 되어 줍니다. 하지만 막상 배당주를 사려고 보면 “배당기준일이 12월 31일이면 30일에 사도 되나요?”, “배당락일에 주가가 떨어지면 손해 아닌가요?”처럼 날짜와 용어 때문에 헷갈리는 부분이 많습니다. 배당금이 내 계좌로 들어오기까지의 정확한 타임라인과 최근 바뀐 배당 제도, 그리고 세금 문제까지 알기 쉽게 정리했습니다.
            </p>
          </header>
        </div>

        {/* 1. T+2 결제일과 배당기준일, 배당락일 */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            1. 배당받으려면 언제까지 사야 할까? (T+2 결제일과 배당락일)
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            주식시장에서 가장 먼저 이해해야 할 규칙은 <strong>‘T+2일 결제 시스템’</strong>입니다. 내가 오늘(T일) 증권사 앱에서 주식을 매수 체결했다고 해서 그 즉시 법적인 주주가 되는 것이 아니라, 거래일 기준 2영업일 뒤(T+2일)에 실제 대금 결제와 주주명부 등재가 완료됩니다. 따라서 <strong>배당기준일(주주명부에 내 이름이 올라가야 하는 날)</strong>에 주주로 인정받으려면 늦어도 <strong>배당기준일로부터 2영업일 전 장 마감 전까지</strong>는 주식을 매수해야 합니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            반대로 <strong>배당기준일 1영업일 전날은 ‘배당락일’</strong>이라고 부릅니다. 이날 주식을 사면 결제가 배당기준일 다음 날에 이루어지므로 이번 배당을 받을 권리가 사라집니다. 이 때문에 배당락일 아침에는 보통 시초가가 전날 종가보다 배당금만큼 낮아져서 출발하는 현상이 나타납니다. 예를 들어 5만 원짜리 주식이 주당 2,000원을 배당한다면, 배당락일에는 이론적으로 4만 8,000원 수준에서 거래를 시작하는 것이 정상입니다. 만약 배당 매수 마감일에 주식을 샀다면, 배당락일에 바로 주식을 팔더라도 배당금을 받을 권리는 그대로 유지됩니다.
          </p>
        </section>

        {/* 2. 최근 바뀐 선배당액 후기준일 제도 */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            2. “12월 말에 샀는데 배당을 못 받았다?” 선배당액 후기준일 제도 주의
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            예전에는 12월 결산 법인이라면 무조건 12월 마지막 영업일이 배당기준일이었습니다. 그래서 투자자들은 회사가 올해 배당금을 얼마 줄지도 모르는 상태에서 12월 말에 주식을 사두고 다음 해 2~3월 주주총회 발표를 기다리는 ‘깜깜이 배당’을 해야 했습니다. 이를 개선하기 위해 최근 금융당국이 배당 절차를 개편하면서, 많은 국내 상장사(특히 은행·보험 등 금융주와 지주사, 대기업)들이 <strong>배당금을 먼저 확정한 뒤 배당기준일을 다음 해 2월 말~3월 말로 지정</strong>하는 ‘선배당액 후기준일’ 방식으로 정관을 바꾸고 있습니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            이 변화는 투자자에게 배당 금액을 확인하고 투자할 수 있다는 큰 장점을 주지만, 기존처럼 무작정 12월 말에만 사두면 안 된다는 뜻이기도 합니다. 심지어 같은 해에 연말 배당 기준일이 2월로 잡히면서 1분기에 배당락이 몰리는 경우도 생깁니다. 따라서 배당주를 매수하기 전에는 반드시 금융감독원 전자공시(DART)나 증권사 앱의 ‘현금배당 결정’ 공시를 열어 해당 기업의 <strong>배당기준일</strong>이 언제인지 직접 확인하는 습관이 필요합니다.
          </p>
        </section>

        {/* 3. 배당 세금과 금융소득종합과세 */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            3. 배당소득세 15.4%와 금융소득종합과세 2,000만 원의 벽
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            배당금도 엄연한 소득이므로 세금을 떼고 입금됩니다. 국내 상장사 배당금은 지급 시 <strong>15.4%(배당소득세 14% + 지방소득세 1.4%)</strong>가 원천징수됩니다. 예를 들어 세전 배당금이 100만 원이라면 실제 통장에 들어오는 돈은 84만 6,000원입니다. 미국 주식의 경우에는 미국 현지에서 먼저 <strong>15%</strong>를 원천징수한 뒤 입금되므로 한국에서 추가로 세금을 떼지는 않습니다(단, 국내 세율 15.4%보다 낮거나 같아 추가 징수가 없을 뿐, 연간 금융소득 합산에는 포함됩니다).
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            여기서 자산이 불어날수록 꼭 신경 써야 할 기준선이 <strong>‘연간 금융소득 2,000만 원’</strong>입니다. 은행 예·적금 이자와 국내외 주식 배당소득을 합쳐 1년에 2,000만 원을 초과하면, 초과분에 대해 다른 근로·사업소득과 합산해 <strong>금융소득종합과세</strong> 대상이 됩니다. 최고 49.5%(지방소득세 포함)의 누진세율이 적용될 수 있을 뿐만 아니라, 직장인 가족의 건강보험 피부양자로 등록된 분이라면 피부양자 자격이 박탈되어 지역가입자 건강보험료를 따로 내야 하는 변수도 생깁니다.
          </p>
        </section>

        {/* 4. 실전 절세 팁 */}
        <section className="rounded-2xl border border-amber-200 bg-amber-50/60 p-5 sm:p-6 dark:border-amber-900/50 dark:bg-amber-950/20 space-y-3">
          <h2 className="text-base sm:text-lg font-bold text-amber-900 dark:text-amber-200">
            4. 배당 투자 수익률을 지키는 가장 현실적인 방법
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            배당소득세 15.4%와 종합과세 부담을 줄이려면 배당주를 담는 ‘그릇’을 바꾸는 것이 가장 효과적입니다. 국내 고배당주나 국내 상장 배당 ETF는 <strong>중개형 ISA 계좌</strong>에 담아 비과세(200만~400만 원) 및 9.9% 분리과세 혜택을 받고, 장기 노후 자금 성격이라면 <strong>연금저축펀드나 IRP</strong>에서 배당금을 세금 없이 재투자해 복리 속도를 높여보세요. 또한 단순히 현재 배당수익률(%)만 높은 종목보다는 주가가 빠져서 배당률이 높아 보이는 착시는 아닌지, 기업이 최근 5년간 배당금을 꾸준히 유지하거나 늘려왔는지(배당성장성)를 함께 살피는 것이 안전합니다.
          </p>
        </section>
      </article>

      <AdBanner />
      <ToolGuideArticle toolId="dividend-basics-guide" />
    </div>
  );
};
