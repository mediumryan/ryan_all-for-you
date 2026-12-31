import { AdBanner } from '../components/common/AdBanner';
import { ToolGuideArticle } from '../components/common/ToolGuideArticle';
import { KnowledgeBreadcrumb } from '../components/common/KnowledgeBreadcrumb';

export const MacroEconomyGuidePage = () => {
  return (
    <div className="space-y-8">
      <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-8">
        <div>
          <KnowledgeBreadcrumb subCategory="경제 / 주식" title="금리·환율·물가 경제지표 읽는 법" />
          <header className="border-b border-slate-100 pb-5 dark:border-slate-800">
            <span className="text-xs font-semibold text-blue-600 dark:text-blue-400">
              MACRO ECONOMY BASICS • 읽는 시간 약 5분
            </span>
            <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              금리·환율·물가 경제지표 읽는 법: 뉴스가 내 통장에 미치는 영향
            </h1>
            <p className="mt-3 text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 leading-7">
              아침 뉴스를 틀면 어김없이 “한국은행 기준금리 동결”, “원/달러 환율 1,380원 돌파”, “소비자물가지수(CPI) 상승” 같은 헤드라인이 나옵니다. 언뜻 보면 나와는 먼 거시경제 이야기 같지만, 사실 이 세 가지 지표는 내 월급의 실질 가치부터 주택담보대출 이자, 예·적금 금리, 해외여행 경비, 심지어 주식 계좌의 수익률까지 직접적으로 흔드는 가장 강력한 변수입니다. 복잡한 경제 용어를 걷어내고 금리·환율·물가가 서로 어떻게 맞물려 움직이는지 큰 그림을 그려보겠습니다.
            </p>
          </header>
        </div>

        {/* 1. 기준금리 사이클 */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            1. 돈의 가격 ‘기준금리’: 인상기와 인하기의 자산 전략
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            금리는 쉽게 말해 <strong>‘돈의 사용료(가격)’</strong>입니다. 시중에 돈이 너무 많이 풀려 물가가 치솟으면 중앙은행은 기준금리를 올려 돈을 거둬들이는 <strong>긴축 사이클</strong>에 들어갑니다. 금리가 오르면 은행 예·적금 금리가 높아져 현금을 들고 있을 매력이 커지는 반면, 변동금리 주택담보대출이나 신용대출을 받은 가계는 매달 내는 이자 부담이 눈덩이처럼 불어납니다. 기업 입장에서도 돈을 빌려 투자하기 부담스러워지고 미래 이익에 대한 할인율이 높아지므로, 특히 AI·바이오 같은 성장주나 레버리지를 많이 쓰는 부동산 시장은 가격 압력을 받기 쉽습니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            반대로 경기가 식고 소비가 위축되면 중앙은행은 기준금리를 낮추는 <strong>완화 사이클</strong>을 선택합니다. 이 시기에는 대출 이자 부담이 줄어들어 기존 대출을 더 낮은 금리로 갈아타기(대환대출) 좋아지고, 예금 금리는 떨어지기 때문에 만기 전에 장기 고정금리 예금을 확보하려는 움직임이 나타납니다. 시중에 유동성이 다시 풀리면서 주식·리츠 같은 위험자산과 기존 고금리 채권에는 우호적인 환경이 조성됩니다.
          </p>
        </section>

        {/* 2. 원/달러 환율 */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            2. 원/달러 환율 상승(강달러), 누구에게는 위기이고 누구에게는 기회일까?
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            환율은 외국 돈과 우리 돈의 교환 비율입니다. 원/달러 환율이 1,200원에서 1,400원으로 올랐다는 것은 1달러를 바꾸는 데 예전보다 200원의 원화가 더 필요하다는 뜻, 즉 <strong>달러 가치가 강해지고 원화 가치가 약해졌다(원화 약세)</strong>는 의미입니다. 환율이 오르면 당장 해외여행 경비와 해외직구 결제 금액이 비싸지고, 수입 원자재 가격이 올라 국내 물가까지 자극하는 부담이 생깁니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            하지만 주식시장에서는 기업마다 명암이 뚜렷하게 갈립니다. 자동차나 반도체처럼 물건을 해외에 팔아 달러로 매출을 올리는 <strong>수출 기업</strong>은 같은 달러를 벌어도 원화로 환전할 때 매출과 이익이 늘어나는 환율 효과를 누립니다. 반면 항공·철강·식품처럼 원유나 곡물 등 원자재를 달러로 사 와야 하는 <strong>내수·수입 비중이 높은 기업</strong>은 원가 부담이 커집니다. 개인 투자자 역시 미국 주식(환노출형)을 이미 보유하고 있다면 원화 환산 평가액이 늘어나는 효과가 있지만, 새로 달러를 사서 투자하기에는 단가가 높아지는 양면성이 있습니다.
          </p>
        </section>

        {/* 3. 물가와 실질금리, 채권 가격의 원리 */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            3. 물가(인플레이션)와 헷갈리기 쉬운 경제 상식 2가지
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            물가가 오른다는 것은 내 지갑 속 1만 원으로 살 수 있는 커피와 점심의 양이 줄어든다는 뜻입니다. 여기서 꼭 기억해야 할 개념이 <strong>‘실질금리(명목금리 - 물가상승률)’</strong>입니다. 예를 들어 은행에서 연 3.5% 예금에 가입했는데 이자소득세 15.4%를 떼고 나면 실제 손에 쥐는 세후 금리는 약 2.96%입니다. 만약 같은 기간 소비자물가가 3.2% 올랐다면 통장 잔고 숫자는 늘었지만 실질 구매력은 오히려 줄어든 셈이 됩니다. 인플레이션 시기에 현금만 쥐고 있으면 손해라는 말이 나오는 이유가 바로 여기에 있습니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            또 하나 많은 분들이 어려워하는 것이 <strong>“왜 기준금리가 내리면 기존 채권 가격이 오를까?”</strong>라는 질문입니다. 시중 금리가 연 4%일 때 발행된 연 4%짜리 채권을 가지고 있다고 가정해 봅시다. 이후 금리가 연 2.5%로 떨어지면 새로 나오는 채권들은 이자를 2.5%밖에 주지 않습니다. 자연히 시장에서는 1년에 4%씩 이자를 주는 기존 채권을 서로 사려고 웃돈을 얹어주게 되고, 그 결과 기존 채권의 시장 가격이 상승하게 됩니다. 즉, 채권 금리와 채권 가격은 서로 반대로 움직이는 시소와 같습니다.
          </p>
        </section>

        {/* 4. 마무리 */}
        <section className="rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-800/40 space-y-3">
          <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
            4. 경제지표를 내 생활에 연결하는 습관
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            거시경제 지표를 볼 때는 단기 등락을 맞히려 애쓰기보다 <strong>‘지금 금리가 높은 국면인가 낮은 국면인가’, ‘물가가 예금 이자보다 빠르게 오르고 있는가’</strong>라는 큰 방향성을 점검하는 것이 중요합니다. 금리 고점 부근에서는 고정금리 예·적금이나 장기 채권의 매력이 커지고, 금리 인하기에는 대출 구조조정과 위험자산 비중 점검이 유리해지는 것처럼, 지표의 흐름을 이해하면 뉴스가 내 자산을 지키는 실전 힌트로 보이기 시작합니다.
          </p>
        </section>
      </article>

      <AdBanner />
      <ToolGuideArticle toolId="macro-economy-guide" />
    </div>
  );
};
