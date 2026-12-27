import { AdBanner } from '../components/common/AdBanner';
import { ToolGuideArticle } from '../components/common/ToolGuideArticle';
import { KnowledgeBreadcrumb } from '../components/common/KnowledgeBreadcrumb';

const DOCUMENTS = [
  {
    name: '진료비 계산서·영수증',
    role: '필수 기본 서류 (카드 영수증이 아닌 병원 수납 영수증)',
    tip: '급여/비급여 총액이 구분되어 나와 있어야 하며, 신용카드 매출전표만으로는 청구할 수 없습니다.',
  },
  {
    name: '진료비 세부내역서',
    role: '비급여 항목이 1원이라도 있으면 사실상 필수',
    tip: '주사료, 도수치료, MRI, 영양제 등 어떤 비급여 처치를 받았는지 항목별로 확인하는 데 쓰입니다.',
  },
  {
    name: '약국 약제비 영수증',
    role: '처방전과 함께 조제받은 약값 청구 시 필수',
    tip: '약 봉투 앞면에 인쇄된 영수증을 버리지 말고 사진으로 찍어 두세요.',
  },
  {
    name: '진단서·소견서·초진차트',
    role: '고액 청구(보통 10만원 이상)나 입원·수술 시 필요',
    tip: '소액 통원은 질병코드(KCD)가 찍힌 처방전이나 통원확인서로 대체할 수 있는 경우가 많습니다.',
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
              MEDICAL INSURANCE BASICS • 읽는 시간 약 4분
            </span>
            <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              실손의료보험(실비) 청구 기초 &amp; 급여·비급여 구별법
            </h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              병원에 다녀온 뒤 실비 보험을 청구하려 할 때 어떤 서류를 챙겨야 하는지, 영수증 속 ‘급여’와 ‘비급여’가 왜 중요한지, 그리고 소액 진료비도 돌려받을 수 있는지 핵심만 정리했습니다.
            </p>
          </header>
        </div>

        {/* 1. 급여 vs 비급여 */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            1. 급여 vs 비급여, 무엇이 다를까?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-5 dark:border-emerald-900/50 dark:bg-emerald-950/20 space-y-2">
              <h3 className="font-bold text-emerald-900 dark:text-emerald-200">✅ 급여 항목 (건강보험 적용)</h3>
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                국가(국민건강보험)가 진료비의 일부를 지원해 주는 항목입니다. 기본 진찰료, 일반 X-ray, 기본 혈액검사, 처방약 등이 해당하며 병원마다 가격이 동일합니다. 실비 청구 시 자기부담금이 상대적으로 적습니다.
              </p>
            </div>
            <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-5 dark:border-amber-900/50 dark:bg-amber-950/20 space-y-2">
              <h3 className="font-bold text-amber-900 dark:text-amber-200">⚠️ 비급여 항목 (본인 전액 부담)</h3>
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                건강보험이 적용되지 않아 환자가 100% 부담하고 병원마다 가격도 다른 항목입니다. 도수치료, 체외충격파, 비급여 MRI, 1인실 상급병실료 등이 해당하며 4세대 실비에서는 자기부담금 비율(30%)이 높고 할증 기준이 됩니다.
              </p>
            </div>
          </div>
        </section>

        {/* 2. 필수 서류 4가지 */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            2. 병원 나오기 전 꼭 챙겨야 할 서류 4가지
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {DOCUMENTS.map((doc) => (
              <div
                key={doc.name}
                className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40 space-y-1.5"
              >
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">{doc.name}</h3>
                <div className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">{doc.role}</div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{doc.tip}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 3. 청구 팁 */}
        <section className="rounded-2xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-800/40 space-y-2">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white">
            💡 알아두면 쓸모있는 실비 청구 상식
          </h2>
          <ul className="list-disc list-inside space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            <li>
              <strong>청구 소멸시효는 3년:</strong> 예전에 다닌 병원 영수증도 진료일로부터 3년 이내라면 몰아서 한 번에 청구할 수 있습니다.
            </li>
            <li>
              <strong>통원 자기부담금 기준:</strong> 의원·병원·종합병원 등 의료기관 규모와 급여/비급여 여부에 따라 최소 공제금(예: 1~2만원 또는 3만원)이 정해져 있으므로, 공제금보다 적은 소액 진료는 청구 대상에서 제외될 수 있습니다.
            </li>
            <li>
              <strong>미용·단순 피로회복 제외:</strong> 미용 목적 시술, 단순 예방접종, 피로회복용 영양제 등은 치료 목적이 아니어서 실비 보상이 어렵습니다.
            </li>
          </ul>
        </section>
      </article>

      <AdBanner />
      <ToolGuideArticle toolId="medical-insurance-guide" />
    </div>
  );
};
