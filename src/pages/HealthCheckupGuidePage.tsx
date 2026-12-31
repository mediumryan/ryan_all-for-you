import { AdBanner } from '../components/common/AdBanner';
import { ToolGuideArticle } from '../components/common/ToolGuideArticle';
import { KnowledgeBreadcrumb } from '../components/common/KnowledgeBreadcrumb';

const CHECKUP_METRICS = [
  {
    name: '혈압 (수축기 / 이완기)',
    normal: '120 / 80 mmHg 미만',
    caution: '140 / 90 mmHg 이상 (고혈압 의심)',
    desc: '검사 직전 계단을 급히 올랐거나 긴장하면 일시적으로 높게 나올 수 있어 5분 이상 안정을 취한 뒤 재측정해야 정확합니다.',
  },
  {
    name: '공복혈당',
    normal: '70 ~ 99 mg/dL',
    caution: '100~125 공복혈당장애 / 126 이상 당뇨병 의심',
    desc: '최소 8시간 이상 금식한 상태에서 잰 혈당입니다. 전날 늦은 야식이나 음주는 수치를 흔들므로 금식 시간을 꼭 지켜야 합니다.',
  },
  {
    name: '간수치 (AST · ALT · γ-GTP)',
    normal: 'AST·ALT 40 U/L 이하 / γ-GTP 남성 63·여성 35 이하',
    caution: '지방간, 음주, 과로, 약물·건기식 복용 시 상승',
    desc: 'ALT는 간세포 손상을, γ-GTP(감마지티피)는 알코올성 간 손상이나 담즙 배설 장애를 민감하게 반영합니다.',
  },
  {
    name: '콜레스테롤 · 중성지방',
    normal: '총콜레스테롤 200 미만 · LDL 130 미만 · 중성지방 150 미만',
    caution: 'LDL(나쁜 콜레스테롤)과 중성지방 상승 시 혈관 건강 주의',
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
              HEALTH CHECKUP GUIDE • 읽는 시간 약 5분
            </span>
            <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              국가·직장인 건강검진 결과표 수치 읽는 법
            </h1>
            <p className="mt-2 text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed">
              매년 또는 격년으로 받는 국가·직장인 건강검진 결과표를 받아 들고도 낯선 영어 약자와 숫자 때문에 맨 아래 적힌 ‘정상’이나 ‘질환 의심’ 판정만 대충 보고 서랍에 넣어두는 분들이 많습니다. 하지만 정상 범위 안에 있더라도 작년보다 수치가 꾸준히 오르고 있다면 이미 몸이 신호를 보내고 있는 것일 수 있습니다. 결과표에서 가장 기본이 되는 4대 핵심 수치의 의미를 알기 쉽게 풀어드립니다.
            </p>
          </header>
        </div>

        {/* 1. 주요 4대 수치 */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            1. 혈관과 대사 건강을 보여주는 4대 핵심 수치
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            가장 먼저 살펴볼 것은 <strong>혈압</strong>과 <strong>공복혈당</strong>입니다. 정상 혈압은 수축기 120mmHg 미만, 이완기 80mmHg 미만이며, 140/90mmHg 이상이면 고혈압 의심 판정을 받습니다. 다만 병원에 늦게 도착해 계단을 뛰어 올라갔거나 흰 가운을 보면 긴장하는 경우 일시적으로 혈압이 높게 나올 수 있으므로, 측정 전 반드시 의자에 앉아 5분 이상 안정을 취한 뒤 재는 것이 정확합니다. 공복혈당은 70~99mg/dL가 정상이며, 100~125mg/dL 구간에 들어섰다면 아직 당뇨병은 아니지만 전 단계인 ‘공복혈당장애’로 식습관과 운동 관리를 시작해야 하는 시점입니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            다음으로 <strong>간수치(AST·ALT·γ-GTP)</strong>는 간세포가 얼마나 손상되었는지 보여주는 지표입니다. 보통 AST와 ALT는 40 U/L 이하가 정상인데, 술을 전혀 마시지 않는 분이라도 비만이나 야식 습관으로 인한 비알코올성 지방간, 혹은 최근 과로하거나 고함량 건강기능식품·한약을 복용했을 때 수치가 오를 수 있습니다. 마지막으로 <strong>콜레스테롤과 중성지방</strong>은 혈관의 노화 속도를 가늠하는 척도입니다. 흔히 ‘나쁜 콜레스테롤’로 불리는 LDL이 130mg/dL 미만, 중성지방이 150mg/dL 미만이어야 혈관에 기름때가 쌓이는 것을 막을 수 있습니다. 반면 HDL은 혈관 벽의 노폐물을 청소하는 ‘좋은 콜레스테롤’이므로 60mg/dL 이상으로 높을수록 좋습니다. 특히 중성지방은 기름진 고기보다 떡, 빵, 면, 과일주스 같은 정제 탄수화물과 음주에 훨씬 민감하게 반응해 치솟는 특징이 있습니다.
          </p>

          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                <tr>
                  <th className="px-4 py-3 font-bold">항목</th>
                  <th className="px-4 py-3 font-bold text-emerald-700 dark:text-emerald-400">정상 범위</th>
                  <th className="px-4 py-3 font-bold text-amber-700 dark:text-amber-400">주의 기준</th>
                  <th className="px-4 py-3 font-bold">해석 포인트</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                {CHECKUP_METRICS.map((item) => (
                  <tr key={item.name} className="bg-white dark:bg-slate-900">
                    <td className="px-4 py-3 font-bold text-slate-900 dark:text-white whitespace-nowrap">{item.name}</td>
                    <td className="px-4 py-3 text-emerald-700 dark:text-emerald-400 font-medium">{item.normal}</td>
                    <td className="px-4 py-3 text-amber-700 dark:text-amber-400 font-medium">{item.caution}</td>
                    <td className="px-4 py-3 text-slate-600 dark:text-slate-300">{item.desc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 2. 검진 전 주의사항 */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            2. 검진 전날 ‘이것’ 때문에 재검 판정받는 흔한 실수
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            건강검진을 앞두고 가장 많이 하는 실수는 “설탕 안 넣은 블랙커피 한 잔쯤은 괜찮겠지” 또는 “입이 텁텁해서 껌 하나만 씹어야지” 하고 생각하는 것입니다. 하지만 검진 전날 밤 9시 이후(최소 8~12시간)에는 순수한 물 외의 모든 음식물과 음료, 껌, 사탕까지 삼가야 합니다. 커피나 껌의 미세한 성분도 위액 분비를 자극하거나 혈당·중성지방 수치를 흔들어 부정확한 결과를 낼 수 있기 때문입니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            또한 검진 2~3일 전에는 과음은 물론 <strong>무리한 근력 운동</strong>도 피하는 것이 좋습니다. 고강도 웨이트 트레이닝이나 마라톤을 하고 나면 근육 세포가 미세하게 손상되면서 혈액 속으로 효소가 빠져나와 간수치(AST)가 실제 간 질환과 무관하게 높게 측정될 수 있습니다. 평소 고혈압이나 당뇨병 약을 드시고 있다면 검진 당일 아침에 약을 먹고 가야 하는지, 중단해야 하는지 반드시 예약한 검진 기관에 미리 문의해 안내를 따르세요.
          </p>
        </section>

        {/* 3. 2차 확진검사 */}
        <section className="rounded-2xl border border-indigo-200 bg-indigo-50/60 p-5 dark:border-indigo-900/50 dark:bg-indigo-950/20 space-y-2">
          <h2 className="text-base font-bold text-indigo-900 dark:text-indigo-200">
            📌 ‘고혈압·당뇨병 의심’ 판정을 받았다면 무료 2차 확진검사를 꼭 받으세요
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            국가 일반건강검진 결과 고혈압이나 당뇨병 질환 의심 판정을 받았다면, 결과표를 지참해 가까운 지정 병·의원을 방문하면 <strong>본인 부담금 없이 무료로 2차 확진검사</strong>를 받을 수 있습니다. 바쁘다는 이유로 미루지 말고 꼭 재검을 받아 초기 관리 골든타임을 지키시기 바랍니다.
          </p>
          <p className="pt-1 text-xs text-slate-500 dark:text-slate-400">
            ※ 본 내용은 일반 성인 기준 참고용 상식이며, 개인의 기저질환이나 복용 약물에 따라 목표 수치가 다를 수 있으므로 정확한 진단은 담당 의사와 상담하세요.
          </p>
        </section>
      </article>

      <AdBanner />
      <ToolGuideArticle toolId="health-checkup-guide" />
    </div>
  );
};
