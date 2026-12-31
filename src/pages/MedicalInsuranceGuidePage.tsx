import { AdBanner } from '../components/common/AdBanner';
import { ToolGuideArticle } from '../components/common/ToolGuideArticle';
import { KnowledgeBreadcrumb } from '../components/common/KnowledgeBreadcrumb';

const DOCUMENTS = [
  {
    name: '진료비 계산서·영수증',
    role: '필수 기본 서류 (카드 매출전표 대체 불가)',
    tip: '급여와 비급여 총액이 구분되어 나와 있어야 하며, 신용카드 영수증만으로는 청구할 수 없습니다.',
  },
  {
    name: '진료비 세부내역서',
    role: '비급여 항목이 1원이라도 있으면 사실상 필수',
    tip: '주사료, 도수치료, MRI, 영양제 등 어떤 비급여 처치를 받았는지 항목별로 확인하는 데 쓰입니다.',
  },
  {
    name: '약국 약제비 영수증',
    role: '처방전과 함께 조제받은 약값 청구 시 필수',
    tip: '약 봉투 앞면에 인쇄된 영수증을 버리지 말고 수령 즉시 사진으로 찍어 두세요.',
  },
  {
    name: '진단서·소견서·초진차트',
    role: '고액 청구(보통 10만 원 이상)나 입원·수술 시 필요',
    tip: '소액 통원은 질병분류코드(KCD)가 적힌 처방전이나 통원확인서로 대체할 수 있는 경우가 많습니다.',
  },
];

export const MedicalInsuranceGuidePage = () => {
  return (
    <div className="space-y-8">
      <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-8">
        <div>
          <KnowledgeBreadcrumb subCategory="생활 상식" title="실손의료보험(실비) 청구 기초 & 급여·비급여" />
          <header className="border-b border-slate-100 pb-5 dark:border-slate-800">
            <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              MEDICAL INSURANCE BASICS • 읽는 시간 약 5분
            </span>
            <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              실손의료보험(실비) 청구 기초 &amp; 급여·비급여 구별법
            </h1>
            <p className="mt-2 text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed">
              감기나 허리 통증으로 병원에 다녀온 뒤 실손의료보험을 청구하려다 보면 막상 어디서부터 어떻게 시작해야 할지 막막해지기 쉽습니다. ‘제2의 국민건강보험’이라 불릴 만큼 가입자가 많지만, 막상 영수증 속 낯선 용어와 서류 누락 때문에 정당하게 돌려받을 수 있는 보험금을 포기하거나 병원을 두 번 방문하는 일이 빈번합니다.
            </p>
          </header>
        </div>

        {/* 1. 급여 vs 비급여 */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            1. 영수증 속 ‘급여’와 ‘비급여’, 왜 내 통장 잔고가 달라질까?
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            병원 수납 창구에서 받는 ‘진료비 계산서·영수증’을 자세히 들여다보면 금액이 크게 <strong>급여</strong>와 <strong>비급여</strong> 두 칸으로 나뉘어 있습니다. 이 구분을 이해하는 것이 실비 보험 활용의 첫걸음입니다. 먼저 <strong>급여 항목</strong>은 국가(국민건강보험)가 진료비의 일부를 지원해 주는 치료를 말합니다. 기본 진찰료, 일반 X-ray 촬영, 기본적인 혈액검사, 의사가 처방해 준 일반 약제 등이 여기에 해당합니다. 급여 항목은 국가가 정한 기준에 따라 가격이 책정되므로 전국 어느 동네 의원을 가든 비용이 동일하며, 환자 본인이 부담하는 비율도 상대적으로 낮습니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            반면 <strong>비급여 항목</strong>은 건강보험 혜택이 전혀 적용되지 않아 환자가 비용의 100%를 우선 부담해야 하는 항목입니다. 정형외과에서 자주 권하는 도수치료나 체외충격파, 비급여 MRI 검사, 1인실 상급병실료, 각종 비급여 주사제 등이 대표적입니다. 비급여는 병원마다 가격을 자율적으로 정할 수 있어 같은 시술이라도 병원별로 수만 원에서 수십만 원까지 차이가 납니다. 특히 현재 판매 중인 4세대 실손보험 기준으로 보면 급여 항목은 자기부담금이 20% 수준이지만, 비급여 항목은 자기부담금이 30%로 더 높고 연간 비급여 청구 금액이 일정 기준을 넘기면 다음 해 보험료가 할증되는 구조이기 때문에 수납 전 반드시 급여·비급여 여부를 확인하는 습관이 중요합니다.
          </p>
        </section>

        {/* 2. 필수 서류 4가지 */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            2. 병원 나오기 전 꼭 챙겨야 할 필수 서류 4가지
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            실비 청구를 할 때 가장 흔히 저지르는 실수는 카드로 결제하고 받은 <strong>신용카드 매출전표</strong>만 사진으로 찍어 보내는 것입니다. 카드 전표에는 총결제 금액만 찍혀 있을 뿐 어떤 진료가 급여이고 비급여인지 전혀 알 수 없기 때문에 보험사 심사에서 100% 보완 요청이 들어옵니다. 반드시 병원에서 발행하는 ‘진료비 계산서·영수증’을 챙겨야 합니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            여기에 영수증의 비급여 칸에 단 1원이라도 찍혀 있다면 <strong>‘진료비 세부내역서’</strong>를 함께 요청해야 합니다. 예를 들어 수납 금액이 15만 원 나왔는데 비급여가 10만 원이라면, 보험사 입장에서는 그 10만 원이 치료 목적의 주사인지 아니면 실비 보상이 안 되는 단순 미용·영양제인지 확인해야 하기 때문입니다. 또한 약국에서 약을 지었다면 약 봉투 앞면에 인쇄된 <strong>약제비 영수증</strong>도 빠뜨리지 말고 촬영해 두어야 병원비와 약값을 함께 청구할 수 있습니다. 입원이나 수술, 혹은 보통 10만 원 이상의 고액 통원 치료를 받았다면 병명이 기재된 진단서나 소견서가 추가로 요구되지만, 일반적인 소액 통원은 질병분류코드(KCD)가 적힌 처방전(환자 보관용)으로 갈음할 수 있는 경우가 많습니다.
          </p>

          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                <tr>
                  <th className="px-4 py-3 font-bold">서류명</th>
                  <th className="px-4 py-3 font-bold">필요한 상황</th>
                  <th className="px-4 py-3 font-bold">실무 체크 팁</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                {DOCUMENTS.map((doc) => (
                  <tr key={doc.name} className="bg-white dark:bg-slate-900">
                    <td className="px-4 py-3 font-bold text-slate-900 dark:text-white whitespace-nowrap">{doc.name}</td>
                    <td className="px-4 py-3 text-indigo-700 dark:text-indigo-400 font-medium">{doc.role}</td>
                    <td className="px-4 py-3 text-slate-600 dark:text-slate-300">{doc.tip}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 3. 흔한 오해와 청구 팁 */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            3. 흔히 놓치는 청구 실수와 소멸시효 3년 활용법
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            “병원비가 8,000원 나왔는데 왜 보험금이 한 푼도 안 들어왔을까요?” 실비 초보자들이 가장 많이 묻는 질문입니다. 실손보험에는 병원 규모와 가입 세대에 따라 <strong>통원 1일당 최소 공제금액(자기부담금)</strong>이 정해져 있기 때문입니다. 보통 동네 의원은 1만 원, 병원급은 1만 5천 원, 상급종합병원은 2만 원(4세대 비급여의 경우 최소 3만 원)이 기본 공제 기준입니다. 따라서 동네 의원에서 진료비로 8,000원을 내고 약국에서 약값으로 5,000원을 냈다면, 각각 공제 기준 금액을 넘지 못해 돌려받는 금액이 0원이 될 수 있습니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            또한 실손보험은 어디까지나 <strong>질병이나 상해의 ‘치료 목적’</strong>만 보장합니다. 감기 기운이 있어서가 아니라 단순히 피로를 풀기 위해 맞은 비타민 수액, 건강검진(단, 검진 중 용종 제거 등 치료 행위가 동반되면 해당 처치 비용은 청구 가능), 예방접종, 미용 목적의 피부과 시술 등은 보상 대상에서 제외됩니다. 반대로 예전에 바빠서 청구를 깜빡하고 서랍에 넣어둔 영수증이 있다면 포기하지 마세요. 보험금 청구권의 <strong>소멸시효는 진료일로부터 3년</strong>이므로, 3년이 지나지 않은 영수증은 날짜별로 모아 보험사 앱에서 한 번에 청구할 수 있습니다.
          </p>
        </section>

        {/* 4. 마무리 */}
        <section className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-5 dark:border-emerald-900/50 dark:bg-emerald-950/20 space-y-2">
          <h2 className="text-base font-bold text-emerald-900 dark:text-emerald-200">
            💡 수납 창구에서 딱 한마디만 기억하세요
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            병원 진료를 마치고 수납할 때 <strong>“실비 청구할 거라서 영수증이랑 세부내역서 같이 주세요”</strong>라고 한마디만 건네면, 나중에 다시 병원을 찾아가는 수고를 덜 수 있습니다. 받아온 서류는 잃어버리기 전에 스마트폰으로 선명하게 사진을 찍어 보험사 전용 앱에 바로 업로드해 두는 습관을 들여 보세요.
          </p>
        </section>
      </article>

      <AdBanner />
      <ToolGuideArticle toolId="medical-insurance-guide" />
    </div>
  );
};
