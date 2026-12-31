import { AdBanner } from '../components/common/AdBanner';
import { ToolGuideArticle } from '../components/common/ToolGuideArticle';
import { KnowledgeBreadcrumb } from '../components/common/KnowledgeBreadcrumb';

export const OverseasTravelGuidePage = () => {
  return (
    <div className="space-y-8">
      <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-8">
        <div>
          <KnowledgeBreadcrumb subCategory="생활 상식" title="해외여행·출장 전 필수 체크리스트" />
          <header className="border-b border-slate-100 pb-5 dark:border-slate-800">
            <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
              OVERSEAS TRAVEL CHECKLIST • 읽는 시간 약 5분
            </span>
            <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              해외여행·출장 전 필수 체크리스트 (여권·환전·DCC 차단)
            </h1>
            <p className="mt-2 text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed">
              오랜만에 떠나는 해외여행이나 중요한 해외 출장을 앞두고 항공권과 숙소만 예매한 채 안심하기 쉽습니다. 하지만 정작 공항 카운터에서 여권 유효기간 때문에 출국이 거절되거나, 여행을 다녀온 뒤 카드 명세서를 보고 예상치 못한 이중 환전 수수료에 당황하는 일이 의외로 흔합니다. 출국 전 반드시 점검해야 할 4가지 핵심 상식을 정리해 드립니다.
            </p>
          </header>
        </div>

        {/* 1. 여권 유효기간 */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            1. 여권 잔여 유효기간 ‘6개월 규칙’, 왜 항공권 예매 전에 확인해야 할까?
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            “여권 만료일이 아직 4개월이나 남았는데 여행 다녀오는 데 문제없겠지”라고 생각하면 큰 낭패를 볼 수 있습니다. 동남아시아, 유럽(솅겐 협약국), 미국 등 전 세계 많은 국가가 입국 심사 시 <strong>여권 잔여 유효기간이 최소 3개월에서 6개월 이상 남아 있어야 입국을 허용</strong>하기 때문입니다. 항공사 역시 현지 입국 거절 시 승객을 다시 태워 와야 하는 책임이 있어, 여권 유효기간이 부족하면 인천공항 탑승 수속 단계에서부터 발권 자체를 막습니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            따라서 항공권을 결제하기 전에 가장 먼저 서랍 속 여권을 꺼내 만료일을 확인해야 합니다. 만약 출국이 임박했는데 유효기간이 부족하다면 인천공항 등에서 당일 발급받을 수 있는 ‘긴급여권(단수여권)’ 제도가 있기는 하지만, 일본·베트남·필리핀 등 일부 국가는 긴급여권을 인정하지 않아 입국이 불가능하므로 미리 여유 있게 재발급을 신청하는 것이 안전합니다.
          </p>
        </section>

        {/* 2. DCC 차단 & 카드 조합 */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            2. 해외원화결제(DCC) 차단과 트래블카드·신용카드 황금 조합
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            해외 상점이나 호텔, 혹은 해외 항공·숙박 예약 사이트에서 결제할 때 화면에 친절하게 한국 돈(KRW)으로 금액이 뜨는 경우가 있습니다. 이를 반가워하며 원화로 결제하면 <strong>해외원화결제(DCC·Dynamic Currency Conversion)</strong>라는 함정에 빠지게 됩니다. 원화로 결제하면 현지 통화를 원화로 바꾸고 다시 카드사 정산 통화(달러)로 바꾸는 이중 환전 과정을 거치면서 <strong>현지 통화 결제보다 3~8%에 달하는 불필요한 수수료</strong>가 추가로 붙기 때문입니다. 출국 전 내가 가진 모든 카드사 앱에 들어가 ‘해외원화결제 차단’ 서비스를 반드시 켜두고, 해외 단말기에서 통화를 선택하라는 화면이 나오면 고민 없이 무조건 <strong>현지 통화(USD·JPY·EUR 등)</strong>를 누르세요.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            카드 구성은 <strong>트래블카드와 신용카드를 함께 챙기는 조합</strong>이 가장 이상적입니다. 식당, 카페, 편의점, 대중교통 같은 일상 결제에는 환전 수수료 우대(100% 환율 우대 등)와 해외 결제 수수료 면제 혜택이 있는 트래블월렛·트래블로그 같은 선불식 트래블카드를 사용하면 수수료를 크게 아낄 수 있습니다. 반면 호텔 체크인 시 요구하는 보증금(디포짓)이나 렌터카 예약처럼 일정 금액을 임시로 묶어두는(가승인) 곳에서는 선불카드가 거절되거나 환불까지 시간이 오래 걸릴 수 있으므로, 비상용 해외 겸용 신용카드를 한 장 챙겨두는 것이 마음 편합니다.
          </p>
        </section>

        {/* 3. 통신과 여행자보험 */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            3. 통신(eSIM·유심·로밍) 선택법과 해외여행자보험의 가치
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            최근 여행자들이 가장 많이 찾는 <strong>eSIM</strong>은 물리적인 유심 칩을 갈아 끼울 필요가 없어 한국에서 사용하던 번호로 오는 문자(은행·카드 인증번호 등)를 그대로 받아볼 수 있다는 큰 장점이 있습니다. 다만 설정 시 기존 한국 유심의 ‘데이터 로밍’은 반드시 끄고, eSIM 회선만 데이터 전용으로 지정해야 요금 폭탄을 피할 수 있습니다. 출국 전 스마트폰이 컨트리락이 걸려 있지 않은지, eSIM 지원 기종인지도 확인해 두세요.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            또한 몇천 원에서 1~2만 원 남짓한 <strong>해외여행자보험</strong>은 아끼지 말고 꼭 가입하는 편이 좋습니다. 해외에서는 단순 감기나 배탈로 응급실만 가도 수십만 원이 청구되기 일쑤이고, 항공기 지연이나 수하물 파손·분실, 휴대폰·카메라 도난 사고가 발생했을 때 여행자보험이 있으면 실질적인 보상을 받을 수 있습니다.
          </p>
        </section>

        {/* 4. 공항 수하물 규정 */}
        <section className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-5 dark:border-emerald-900/50 dark:bg-emerald-950/20 space-y-2">
          <h2 className="text-base font-bold text-emerald-900 dark:text-emerald-200">
            🔋 공항 보안검색대에서 멈추지 않는 수하물 핵심 규칙
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            짐을 쌀 때 가장 많이 실수하는 두 가지는 <strong>보조배터리</strong>와 <strong>액체류</strong>입니다. 스마트폰 보조배터리와 전자담배 등 리튬이온 배터리가 들어간 기기는 기압 변화와 충격으로 인한 화재 위험 때문에 부치는 짐(위탁수하물)에 절대 넣으면 안 되며, 반드시 <strong>직접 들고 타는 기내 수하물</strong>로 가져가야 합니다. 반대로 스킨·로션·치약·선크림 같은 액체·젤류는 각각 <strong>100ml 이하 용기</strong>에 담아 1L 투명 지퍼백 1개에 넣어야만 기내 반입이 가능하므로, 100ml가 넘는 화장품은 처음부터 위탁수하물 캐리어에 넣어 부치는 것이 안전합니다.
          </p>
        </section>
      </article>

      <AdBanner />
      <ToolGuideArticle toolId="overseas-travel-guide" />
    </div>
  );
};
