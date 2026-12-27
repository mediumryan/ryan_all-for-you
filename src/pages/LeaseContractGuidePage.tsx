import { AdBanner } from '../components/common/AdBanner';
import { ToolGuideArticle } from '../components/common/ToolGuideArticle';
import { KnowledgeBreadcrumb } from '../components/common/KnowledgeBreadcrumb';

const REGISTRY_SECTIONS = [
  {
    part: '표제부',
    title: '건물·토지의 기본 정보 확인',
    check: '계약하려는 호수·면적·용도(근린생활시설 등 불법 건축물 여부)가 실제 집과 일치하는지 확인합니다.',
    warning: '용도가 "근린생활시설"이나 "위반건축물"로 되어 있으면 전세자금대출 및 보증보험 가입이 거절될 수 있습니다.',
  },
  {
    part: '갑구 (소유권)',
    title: '진짜 집주인 & 압류·가압류 확인',
    check: '현재 소유자가 계약서에 나온 임대인과 동일한지, 신분증과 대조합니다.',
    warning: '압류, 가압류, 경매개시결정, 가처분, 신탁등기가 적혀 있다면 보증금을 떼일 위험이 매우 높으므로 계약을 피하는 것이 안전합니다.',
  },
  {
    part: '을구 (소유권 외 권리)',
    title: '근저당권(대출) 금액 확인',
    check: '채권최고액을 확인합니다. 은행 대출 원금은 보통 채권최고액의 약 80%(채권최고액 ÷ 1.2) 수준입니다.',
    warning: '선순위 근저당(채권최고액) + 다른 세입자 보증금 + 내 보증금의 합계가 집 시세의 70~80%를 넘으면 깡통전세 위험이 큽니다.',
  },
];

const SAFETY_STEPS = [
  '계약 당일 오전에 등기부등본을 직접 새로 떼어 권리 변동이 없는지 재확인하기',
  '임대인 국세·지방세 완납증명서 확인 (세금 체납이 있으면 경매 시 세금이 보증금보다 우선 변제됨)',
  '특약사항에 "잔금일 익일까지 새로운 근저당 설정 금지 및 위반 시 계약 해제·위약금 배상" 명시하기',
  '잔금 치른 당일 바로 주민센터(또는 정부24)에서 전입신고 + 확정일자 받아 대항력·우선변제권 확보하기',
  '전세보증금반환보증(HUG·HF·SGI) 가입 가능 여부를 계약 전에 미리 확인하기',
];

export const LeaseContractGuidePage = () => {
  return (
    <div className="space-y-8">
      <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-8">
        <div>
          <KnowledgeBreadcrumb subCategory="경제 / 주식" title="전·월세 계약 & 등기부등본 보는 법" />
          <header className="border-b border-slate-100 pb-5 dark:border-slate-800">
            <span className="text-xs font-semibold text-rose-600 dark:text-rose-400">
              REAL ESTATE &amp; LEASE SAFETY • 읽는 시간 약 5분
            </span>
            <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              전·월세 계약 전 등기부등본 보는 법 &amp; 전세사기 예방
            </h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              사회초년생이 첫 자취방을 구하거나 전·월세 계약을 앞두고 가장 두려워하는 것이 보증금 사고입니다. 대법원 인터넷등기소에서 700원~1,000원으로 열람할 수 있는 등기부등본 핵심 3구역과 계약 전후 필수 체크리스트를 정리했습니다.
            </p>
          </header>
        </div>

        {/* 1. 등기부등본 표제부·갑구·을구 */}
        <section className="space-y-4">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            1. 등기부등본 3구역(표제부·갑구·을구) 핵심 포인트
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {REGISTRY_SECTIONS.map((sec) => (
              <div
                key={sec.part}
                className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-800/40 space-y-2.5"
              >
                <span className="inline-block rounded-full bg-indigo-600 px-2.5 py-0.5 text-[11px] font-bold text-white">
                  {sec.part}
                </span>
                <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">{sec.title}</h3>
                <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">{sec.check}</p>
                <p className="rounded-xl bg-rose-50/80 dark:bg-rose-950/30 p-3 text-xs font-medium text-rose-700 dark:text-rose-300 leading-relaxed">
                  ⚠️ {sec.warning}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 2. 대항력과 우선변제권 */}
        <section className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-5 dark:border-emerald-900/50 dark:bg-emerald-950/20 space-y-2">
          <h2 className="text-base font-bold text-emerald-900 dark:text-emerald-200">
            💡 전입신고 + 확정일자, 왜 잔금일 당일에 바로 해야 할까?
          </h2>
          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            <strong>대항력(이사 + 전입신고)</strong>의 효력은 신고한 <strong>다음 날 0시</strong>부터 발생합니다. 반면 은행의 근저당권은 등기 접수 당일 낮부터 효력이 생깁니다. 따라서 잔금 치른 날 바로 전입신고와 확정일자를 마쳐야 집주인이 같은 날 몰래 대출을 받는 위험(당일 0시 시차 문제)을 최소화할 수 있습니다.
          </p>
        </section>

        {/* 3. 체크리스트 */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            2. 계약 전·중·후 반드시 챙겨야 할 5가지
          </h2>
          <ul className="space-y-2">
            {SAFETY_STEPS.map((step, idx) => (
              <li
                key={step}
                className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-3.5 text-xs sm:text-sm text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
              >
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-[11px] font-bold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                  {idx + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ul>
        </section>
      </article>

      <AdBanner />
      <ToolGuideArticle toolId="lease-contract-guide" />
    </div>
  );
};
