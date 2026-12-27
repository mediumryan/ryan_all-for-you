import { AdBanner } from '../components/common/AdBanner';
import { ToolGuideArticle } from '../components/common/ToolGuideArticle';
import { KnowledgeBreadcrumb } from '../components/common/KnowledgeBreadcrumb';
import { getStatutoryRates } from '../data/statutoryRegistry';

export const PayslipInsuranceGuidePage = () => {
  const statutory = getStatutoryRates();
  const npPct = (statutory.nationalPension.employeeRate * 100).toFixed(2);
  const hiPct = (statutory.healthInsurance.employeeRate * 100).toFixed(3);
  const ltcPct = (statutory.longTermCare.ratioOfHealthInsurance * 100).toFixed(2);
  const eiPct = (statutory.employmentInsurance.employeeRate * 100).toFixed(1);

  const INSURANCE_ITEMS = [
    {
      name: '국민연금',
      rate: `근로자 부담 ${npPct}% (회사가 동일 금액 추가 부담)`,
      purpose: '만 65세 이후 노후 연금이나 장애·유족연금 재원으로 적립됩니다.',
      note: `기준소득월액 상·하한액(${statutory.nationalPension.baseMin.toLocaleString()}원 ~ ${statutory.nationalPension.baseMax.toLocaleString()}원)이 정해져 있습니다.`,
    },
    {
      name: '건강보험',
      rate: `근로자 부담 ${hiPct}% (회사 50% : 근로자 50%)`,
      purpose: '병원·약국 진료 시 건강보험 급여 혜택을 받기 위한 사회보험료입니다.',
      note: '매년 4월 전년도 실제 소득을 기준으로 연말정산(추가 징수 또는 환급)이 한 번 일어납니다.',
    },
    {
      name: '장기요양보험',
      rate: `건강보험료의 ${ltcPct}%`,
      purpose: '고령·노인성 질병으로 일상생활이 어려운 분들의 요양 서비스를 지원합니다.',
      note: '독립적인 요율이 아니라 내가 내는 건강보험료에 비례해 자동으로 산정됩니다.',
    },
    {
      name: '고용보험',
      rate: `근로자 부담 ${eiPct}%`,
      purpose: '퇴직 시 실업급여(구직급여), 육아휴직 급여, 내일배움카드 훈련비 등의 재원이 됩니다.',
      note: '고용보험 가입 기간(이직 전 18개월 중 180일 이상)이 실업급여 수급의 핵심 조건입니다.',
    },
  ];

  return (
    <div className="space-y-8">
      <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-8">
        <div>
          <KnowledgeBreadcrumb subCategory="기초 실무" title="급여명세서 해석 & 4대보험 기본 상식" />
          <header className="border-b border-slate-100 pb-5 dark:border-slate-800">
            <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              PAYSLIP &amp; 4 MAJOR INSURANCES • 읽는 시간 약 4분
            </span>
            <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              직장인 급여명세서 항목별 해석 &amp; 4대보험 기본 상식
            </h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              세전 월급과 실제 통장에 찍히는 실수령액의 차이, 매달 급여명세서 공제란에 적힌 4대보험과 소득세가 어떻게 계산되는지 {statutory.year}년 법정 요율 기준으로 알기 쉽게 정리했습니다.
            </p>
          </header>
        </div>

        {/* 1. 급여명세서 큰 구조 */}
        <section className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-800/40 space-y-3">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            1. 급여명세서는 딱 두 부분으로 나뉩니다
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
            <div className="rounded-xl bg-white dark:bg-slate-900 p-4 border border-slate-200 dark:border-slate-700 space-y-1.5">
              <div className="font-bold text-indigo-600 dark:text-indigo-400">➕ 지급 항목 (세전 급여)</div>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                기본급 + 고정수당 + 연장·야간수당 + 비과세 수당(식대·자가운전보조금 등). 여기서 <strong>비과세 수당을 뺀 금액(과세급여)</strong>을 기준으로 4대보험과 세금이 계산됩니다.
              </p>
            </div>
            <div className="rounded-xl bg-white dark:bg-slate-900 p-4 border border-slate-200 dark:border-slate-700 space-y-1.5">
              <div className="font-bold text-rose-600 dark:text-rose-400">➖ 공제 항목 (세금·보험료)</div>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                4대보험(국민·건강·장기요양·고용) + 근로소득세 + 지방소득세(근로소득세의 10%). 지급 합계에서 공제 합계를 뺀 금액이 실제 입금되는 <strong>실수령액</strong>입니다.
              </p>
            </div>
          </div>
        </section>

        {/* 2. 4대보험 상세 */}
        <section className="space-y-4">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            2. 4대보험 공제 항목별 요율과 역할 ({statutory.year}년 기준)
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {INSURANCE_ITEMS.map((item) => (
              <div
                key={item.name}
                className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-900 space-y-2"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">{item.name}</h3>
                  <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                    {item.rate}
                  </span>
                </div>
                <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">{item.purpose}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">💡 {item.note}</p>
              </div>
            ))}
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            ※ 산재보험은 근로자가 1원도 부담하지 않고 회사가 전액 부담하므로 급여명세서 공제란에는 나타나지 않습니다.
          </p>
        </section>

        {/* 3. 근로소득세 원천징수비율 팁 */}
        <section className="rounded-2xl border border-indigo-200 bg-indigo-50/60 p-5 dark:border-indigo-900/50 dark:bg-indigo-950/20 space-y-2">
          <h2 className="text-base font-bold text-indigo-900 dark:text-indigo-200">
            💡 근로소득세 80% · 100% · 120% 선택이란?
          </h2>
          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            근로소득세는 국세청 간이세액표에 따라 매달 미리 떼었다가 다음 해 2월 연말정산에서 최종 정산합니다. 회사에 원천징수세액 비율을 <strong>80%</strong>로 신청하면 매달 실수령액이 조금 늘어나고(대신 연말정산 환급이 줄거나 추가 납부 가능), <strong>120%</strong>로 신청하면 매달 세금을 더 내는 대신 연말정산 때 돌려받을 확률이 높아집니다.
          </p>
        </section>
      </article>

      <AdBanner />
      <ToolGuideArticle toolId="payslip-insurance-guide" />
    </div>
  );
};
