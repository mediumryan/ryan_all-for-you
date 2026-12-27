import { AdBanner } from '../components/common/AdBanner';
import { ToolGuideArticle } from '../components/common/ToolGuideArticle';
import { KnowledgeBreadcrumb } from '../components/common/KnowledgeBreadcrumb';
import { getStatutoryRates } from '../data/statutoryRegistry';

export const LaborContractGuidePage = () => {
  const statutory = getStatutoryRates();
  const minHourly = statutory.minimumWage.hourly.toLocaleString();
  const minMonthly = statutory.minimumWage.monthly209.toLocaleString();
  const mealTaxFree = statutory.mealNonTaxableLimit.toLocaleString();

  const CHECKLIST = [
    {
      num: '01',
      title: '포괄임금제(고정 OT) 포함 여부 및 시간 확인',
      detail:
        '계약 연봉 안에 연장·야간근로수당(예: 월 20시간 고정OT)이 이미 포함되어 있는지 확인하세요. 고정 OT가 포함되어 있다면 기본급이 낮아져 실제 추가 야근 시 초과 수당 기준이 달라질 수 있습니다.',
    },
    {
      num: '02',
      title: '퇴직금 "별도"인지 "포함(연봉÷13)"인지 확인',
      detail:
        '표준 연봉계약서는 퇴직금 별도(연봉 ÷ 12 = 월급)가 원칙입니다. 간혹 "퇴직금 포함 연봉"으로 적어 실수령 월급을 줄이는 경우가 있으니 반드시 구분해야 합니다.',
    },
    {
      num: '03',
      title: '수습기간 90% 감액 조건 확인',
      detail: `1년 이상 근로계약을 체결한 경우에만 수습 최대 3개월간 최저임금(${statutory.year}년 시급 ${minHourly}원 / 월 ${minMonthly}원)의 90% 지급이 가능합니다. 단기 계약(1년 미만)이나 단순노무직은 감액할 수 없습니다.`,
    },
    {
      num: '04',
      title: '식대·자가운전보조금 비과세 항목 분리 여부',
      detail: `급여에 식대(월 ${mealTaxFree}원 한도)가 비과세 항목으로 분리되어 있으면 세금과 4대보험료가 줄어 같은 연봉이라도 실수령액이 늘어납니다.`,
    },
    {
      num: '05',
      title: '소정근로시간 및 휴게시간 명시',
      detail:
        '보통 주 40시간(1일 8시간)이 기본이며, 8시간 근무 시 최소 1시간의 휴게시간(보통 점심시간)이 무급으로 주어집니다. 실제 출퇴근 시간과 일치하는지 확인하세요.',
    },
    {
      num: '06',
      title: '연차유급휴가 및 병가·경조사 기준',
      detail:
        '입사 1년 미만은 매월 개근 시 1일씩(최대 11일), 1년 이상 근무 시 15일의 연차가 법적으로 보장됩니다. 법정 연차 외 유급 병가나 리프레시 휴가가 있는지 취업규칙도 함께 살펴보세요.',
    },
    {
      num: '07',
      title: '계약서 교부(사본 수령) 여부',
      detail:
        '근로기준법상 회사는 근로계약서를 작성해 반드시 근로자에게 1부 교부해야 합니다. 전자서명 시 PDF 다운로드, 서면 서명 시 사진 촬영이나 사본 요청을 꼭 챙기세요.',
    },
  ];

  return (
    <div className="space-y-8">
      <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-8">
        <div>
          <KnowledgeBreadcrumb subCategory="기초 실무" title="근로계약서·연봉계약서 필수 확인 7가지" />
          <header className="border-b border-slate-100 pb-5 dark:border-slate-800">
            <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
              LABOR CONTRACT CHECKLIST • 읽는 시간 약 4분
            </span>
            <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              근로계약서·연봉계약서 사인 전 필수 확인 7가지
            </h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              합격의 기쁨에 계약서 내용을 대충 훑고 바로 서명했다가 나중에 퇴직금·야근수당 문제로 당황하는 경우가 많습니다. 사회초년생과 이직자가 사인하기 전 반드시 짚고 넘어가야 할 7가지 핵심 포인트를 정리했습니다.
            </p>
          </header>
        </div>

        <section className="space-y-3.5">
          {CHECKLIST.map((item) => (
            <div
              key={item.num}
              className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-800/40 flex flex-col sm:flex-row gap-3 sm:gap-5"
            >
              <div className="shrink-0">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-600 text-xs font-extrabold text-white font-mono">
                  {item.num}
                </span>
              </div>
              <div className="space-y-1.5">
                <h2 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">{item.title}</h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{item.detail}</p>
              </div>
            </div>
          ))}
        </section>
      </article>

      <AdBanner />
      <ToolGuideArticle toolId="labor-contract-guide" />
    </div>
  );
};
