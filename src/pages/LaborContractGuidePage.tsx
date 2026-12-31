import { AdBanner } from '../components/common/AdBanner';
import { ToolGuideArticle } from '../components/common/ToolGuideArticle';
import { KnowledgeBreadcrumb } from '../components/common/KnowledgeBreadcrumb';
import { getStatutoryRates } from '../data/statutoryRegistry';

export const LaborContractGuidePage = () => {
  const statutory = getStatutoryRates();
  const minHourly = statutory.minimumWage.hourly.toLocaleString();
  const minMonthly = statutory.minimumWage.monthly209.toLocaleString();
  const mealTaxFree = statutory.mealNonTaxableLimit.toLocaleString();

  return (
    <div className="space-y-8">
      <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-8">
        <div>
          <KnowledgeBreadcrumb subCategory="기초 실무" title="근로계약서·연봉계약서 필수 확인 7가지" />
          <header className="border-b border-slate-100 pb-5 dark:border-slate-800">
            <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
              LABOR CONTRACT CHECKLIST • 읽는 시간 약 5분
            </span>
            <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              근로계약서·연봉계약서 사인 전 필수 확인 7가지
            </h1>
            <p className="mt-2 text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
              최종 합격을 통보받고 첫 출근 날 책상 위에 놓인 근로계약서를 마주하면, 설렘과 긴장감 때문에 조항을 꼼꼼히 읽지 못한 채 서명부터 하는 경우가 많습니다. 하지만 근로계약서는 입사 후 나의 월급, 야근 수당, 휴가, 그리고 퇴직 시 받을 퇴직금까지 결정짓는 가장 강력한 법적 기준입니다. 한 번 서명한 계약 조건은 추후 되돌리기 어렵기 때문에, 사회초년생과 이직자 모두 사인하기 전 반드시 7가지 핵심 항목을 짚고 넘어가야 합니다.
            </p>
          </header>
        </div>

        {/* 1. 급여 구조: 포괄임금제와 퇴직금 */}
        <section className="space-y-3.5">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            1. 연봉 총액보다 중요한 급여 구성: 포괄임금제·퇴직금·비과세
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            계약서에서 가장 먼저 눈을 크게 뜨고 확인해야 할 대목은 연봉 숫자가 아니라 그 연봉이 어떤 항목으로 쪼개져 있는가입니다. 대표적인 것이 <strong>포괄임금제(고정 OT)</strong> 포함 여부입니다. 예를 들어 연봉 3,600만 원 계약서에 "월 20시간의 고정 연장근로수당이 포함되어 있다"고 적혀 있다면, 실제 기본급은 그만큼 낮아지고 매달 20시간까지는 야근을 하더라도 추가 수당이 나오지 않습니다. 반대로 고정 OT가 없는 순수 연봉제라면 1시간만 연장근무를 해도 통상임금의 1.5배를 별도로 청구할 수 있으므로, 두 회사의 제시 연봉이 같더라도 실제 시급 가치는 크게 달라집니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            둘째로 <strong>퇴직금 별도 여부</strong>를 반드시 확인하세요. 표준 연봉계약서는 연봉을 12로 나누어 매달 급여를 지급하고, 퇴직 시 별도로 1개월 치 평균임금에 해당하는 퇴직금을 적립해 주는 '퇴직금 별도'가 원칙입니다. 간혹 연봉 총액을 높여 보이게 하려고 퇴직금을 연봉에 합산해 '연봉 ÷ 13' 방식으로 계약하는 사례가 있는데, 이 경우 매달 통장에 찍히는 월급 자체가 1/13 수준으로 줄어들게 됩니다. 또한 셋째로 급여 명세 안에 <strong>식대(월 {mealTaxFree}원 한도)</strong>나 자가운전보조금 같은 비과세 수당이 별도 항목으로 분리되어 있는지도 살펴보세요. 같은 세전 연봉이라도 비과세 식대가 분리되어 있으면 그만큼 과세 대상 소득이 줄어 소득세와 4대보험료가 절약되므로 실질 수령액이 늘어납니다.
          </p>
        </section>

        {/* 2. 수습기간 감액과 근로시간 */}
        <section className="space-y-3.5">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            2. 수습기간 90% 감액 조건과 소정근로시간·휴게시간 점검
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            수습기간 급여 감액은 실무에서 분쟁이 가장 잦은 조항 중 하나입니다. 근로기준법과 최저임금법에 따라 회사가 수습기간(최대 3개월) 동안 급여의 90%만 지급하려면 반드시 <strong>1년 이상의 근로계약</strong>을 체결해야 합니다. 만약 계약 기간이 1년 미만인 단기 계약직이거나 단순노무직에 해당한다면 수습기간이라 하더라도 급여를 90%로 깎을 수 없으며, {statutory.year}년 최저임금(시급 {minHourly}원 / 주 40시간 기준 월 {minMonthly}원) 이상을 전액 지급해야 합니다. 계약서에 수습기간과 급여 지급률이 명시되어 있는지, 1년 이상 계약 조건을 충족하는지 꼭 대조해 보세요.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            다섯 번째로 확인할 사항은 <strong>소정근로시간과 휴게시간</strong>입니다. 일반적인 주 5일 근무제 회사는 1일 8시간, 주 40시간을 소정근로시간으로 정하며, 8시간 근무 도중 최소 1시간의 무급 휴게시간(보통 점심시간 12:00~13:00)이 부여됩니다. 그래서 오전 9시 출근, 오후 6시 퇴근(총 체류 시간 9시간 중 휴게 1시간 제외)이 표준이 됩니다. 간혹 면접 때 들었던 출퇴근 시간이나 유연근무제 안내와 계약서상의 근무 시간이 다르게 적혀 있는 경우가 있으므로 실제 근무 형태와 일치하는지 확인해야 합니다.
          </p>
        </section>

        {/* 3. 연차휴가와 계약서 교부 */}
        <section className="space-y-3.5">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            3. 연차유급휴가 기준과 계약서 사본 수령의 중요성
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            여섯 번째로 <strong>연차유급휴가와 복리후생 기준</strong>을 살펴보아야 합니다. 법적으로 입사 1년 미만 근로자는 한 달을 개근할 때마다 1일씩(최대 11일) 연차가 발생하며, 만 1년 근무를 채우면 15일의 연차가 새롭게 주어집니다. 일부 회사에서는 '입사 첫해 연차를 다음 해 15일에서 미리 당겨 쓴다'는 식으로 잘못 안내하거나, 법정 공휴일을 개인 연차에서 차감(연차 대체)하는 조항을 슬쩍 넣어두기도 합니다. 현재는 상시 5인 이상 사업장이라면 법정 공휴일이 유급휴일로 보장되므로 개인 연차를 깎을 수 없습니다. 유급 병가나 경조사 휴가 기준은 보통 계약서 대신 사내 취업규칙에 담겨 있으므로 입사 직후 함께 열람해 두는 것이 좋습니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            마지막 일곱 번째는 <strong>계약서 교부(사본 수령)</strong>입니다. 근로기준법 제17조에 따라 사용자는 근로계약을 체결할 때 근로조건이 명시된 서면을 반드시 근로자에게 1부 내어주어야 합니다. 하지만 현장에서 서명만 받고 회사가 원본을 가져간 뒤 사본을 주지 않거나, 전자서명 링크가 만료되어 본인이 계약서를 보관하지 못하는 일이 빈번합니다. 전자계약이라면 서명 완료 직후 PDF 파일을 개인 이메일이나 클라우드에 저장해 두고, 종이 계약서라면 사본 1부를 요청하거나 그 자리에서 스마트폰으로 전 페이지를 촬영해 보관해 두어야 훗날 급여나 퇴직금 분쟁이 생겼을 때 나를 지킬 수 있습니다.
          </p>
        </section>

        {/* 4. 마무리 */}
        <section className="rounded-2xl border border-indigo-200 bg-indigo-50/60 p-5 dark:border-indigo-900/50 dark:bg-indigo-950/20 space-y-2">
          <h2 className="text-base font-bold text-indigo-900 dark:text-indigo-200">
            4. 서명 전 질문하는 것은 당연한 권리입니다
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            계약서를 받았는데 고정 OT 시간이나 수습 급여 조건이 면접 때 안내받은 내용과 다르다면, 눈치 보지 말고 인사담당자에게 정중히 확인을 요청해야 합니다. "제가 이해한 조건과 계약서 문구가 조금 다른 것 같아 확인차 여쭙습니다"라고 묻는 것은 까다로운 요구가 아니라 건강한 근로 관계를 시작하기 위한 기본적인 소통입니다. 위 7가지 항목을 체크리스트 삼아 꼼꼼히 확인하고 기분 좋은 첫 출근을 맞이하시길 바랍니다.
          </p>
        </section>
      </article>

      <AdBanner />
      <ToolGuideArticle toolId="labor-contract-guide" />
    </div>
  );
};
