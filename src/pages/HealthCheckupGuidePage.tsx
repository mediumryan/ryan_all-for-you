import { AdBanner } from '../components/common/AdBanner';
import { ToolGuideArticle } from '../components/common/ToolGuideArticle';
import { KnowledgeBreadcrumb } from '../components/common/KnowledgeBreadcrumb';

const CHECKUP_METRICS = [
  {
    name: '혈압 (수축기 / 이완기)',
    normal: '120 / 80 mmHg 미만',
    caution: '140 / 90 mmHg 이상이면 고혈압 의심',
    desc: '검사 직전 계단을 급히 올랐거나 긴장하면 일시적으로 높게 나올 수 있습니다. 자리에 앉아 5분 이상 안정을 취한 뒤 재측정하는 것이 정확합니다.',
  },
  {
    name: '공복혈당',
    normal: '70 ~ 99 mg/dL',
    caution: '100~125 공복혈당장애 / 126 이상 당뇨병 의심',
    desc: '최소 8시간 이상 금식한 상태에서 잰 혈당입니다. 전날 늦게 야식이나 술을 마시면 수치가 흔들리므로 금식 시간을 꼭 지켜야 합니다.',
  },
  {
    name: '간수치 (AST · ALT · γ-GTP)',
    normal: 'AST·ALT 40 U/L 이하 / γ-GTP 남성 63·여성 35 이하',
    caution: '지방간, 음주, 과로, 약물·건강기능식품 복용 시 상승',
    desc: 'ALT는 간세포 자체의 손상을, γ-GTP(감마지티피)는 알코올성 간 손상이나 담즙 배설 장애를 민감하게 반영합니다.',
  },
  {
    name: '콜레스테롤 · 중성지방',
    normal: '총콜레스테롤 200 미만 · LDL 130 미만 · 중성지방 150 미만 (mg/dL)',
    caution: 'LDL(나쁜 콜레스테롤)과 중성지방이 높으면 혈관 건강 주의',
    desc: 'HDL은 혈관을 청소하는 좋은 콜레스테롤이라 높을수록(60 이상) 좋고, 중성지방은 탄수화물·당류·음주 영향을 크게 받습니다.',
  },
];

export const HealthCheckupGuidePage = () => {
  return (
    <div className="space-y-8">
      <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-8">
        <div>
          <KnowledgeBreadcrumb subCategory="생활 상식" title="국가·직장인 건강검진 결과표 수치 읽는 법" />
          <header className="border-b border-slate-100 pb-5 dark:border-slate-800">
            <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              HEALTH CHECKUP GUIDE • 읽는 시간 약 4분
            </span>
            <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              국가·직장인 건강검진 결과표 수치 읽는 법
            </h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              매년 또는 격년으로 받는 건강검진 결과표를 열어보면 낯선 영어 약자와 숫자 때문에 어디가 안 좋은지 헷갈리기 쉽습니다. 가장 기본이 되는 4대 핵심 수치의 정상 범위와 검진 전 주의사항을 정리했습니다.
            </p>
          </header>
        </div>

        {/* 1. 주요 4대 수치 */}
        <section className="space-y-4">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            1. 결과표에서 가장 먼저 확인하는 4가지 수치
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {CHECKUP_METRICS.map((item) => (
              <div
                key={item.name}
                className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-800/40 space-y-2.5"
              >
                <h3 className="text-base font-bold text-slate-900 dark:text-white">{item.name}</h3>
                <div className="space-y-1 text-xs">
                  <div className="font-semibold text-emerald-600 dark:text-emerald-400">✅ 정상: {item.normal}</div>
                  <div className="font-semibold text-amber-600 dark:text-amber-400">⚠️ 주의: {item.caution}</div>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 2. 검진 전 주의사항 */}
        <section className="rounded-2xl border border-indigo-200 bg-indigo-50/60 p-5 dark:border-indigo-900/50 dark:bg-indigo-950/20 space-y-2">
          <h2 className="text-sm font-bold text-indigo-900 dark:text-indigo-200">
            📌 정확한 결과를 위한 건강검진 전 체크사항
          </h2>
          <ul className="list-disc list-inside space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            <li>
              <strong>금식 시간 준수:</strong> 검진 전날 밤 9시 이후(최소 8~12시간)에는 물 외의 음식, 커피, 껌, 사탕도 삼가야 혈당·콜레스테롤 수치가 정확합니다.
            </li>
            <li>
              <strong>금주 &amp; 과격한 운동 피하기:</strong> 검진 2~3일 전 과음이나 무리한 근력 운동은 간수치(AST·ALT)를 일시적으로 높일 수 있습니다.
            </li>
            <li>
              <strong>2차 확진검사 무료 활용:</strong> 일반검진 결과 고혈압·당뇨병 의심 판정을 받았다면 지정 병원에서 무료로 2차 확진검사를 받을 수 있으니 미루지 말고 꼭 방문하세요.
            </li>
          </ul>
          <p className="pt-1 text-[11px] text-slate-500 dark:text-slate-400">
            ※ 본 내용은 일반 성인 기준 참고용 상식이며, 기저질환이나 복용 중인 약물에 따라 개인별 목표 수치가 다를 수 있으므로 정확한 진단은 담당 의사와 상담하세요.
          </p>
        </section>
      </article>

      <AdBanner />
      <ToolGuideArticle toolId="health-checkup-guide" />
    </div>
  );
};
