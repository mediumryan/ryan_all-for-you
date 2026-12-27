import { AdBanner } from '../components/common/AdBanner';
import { ToolGuideArticle } from '../components/common/ToolGuideArticle';
import { KnowledgeBreadcrumb } from '../components/common/KnowledgeBreadcrumb';

const UTILITY_TIPS = [
  {
    title: '⚡ 전기요금 — 누진제 3단계 구조 이해하기',
    summary: '주택용 전기요금은 사용량(kWh)이 일정 구간을 넘길 때마다 단가가 계단식으로 비싸집니다.',
    points: [
      '여름(7~8월)에는 누진 구간이 완화되지만, 겨울철 전기난로·온풍기 상시 가동 시 요금 폭탄의 주원인이 됩니다.',
      '에어컨은 껐다 켰다 반복하기보다 인버터형이라면 적정 온도(25~26℃)로 연속 운전하는 편이 전력 소모가 적습니다.',
      '셋톱박스·전자레인지·컴퓨터 멀티탭은 대기전력이 크므로 개별 스위치 멀티탭으로 외출 시 꺼두면 효과가 큽니다.',
    ],
  },
  {
    title: '🔥 도시가스 — 계량기 읽는 법 & 난방비 절약',
    summary: '가스 고지서는 계량기의 검은색 정수 부분(m³) 증가량에 열량·단가를 곱해 청구됩니다.',
    points: [
      '단기 외출 시 보일러를 완전히 끄면 식은 물을 다시 데우는 데 가스가 더 많이 듭니다. 외출 모드 대신 현재 온도보다 2~3℃만 낮춰 두세요.',
      '자취방이나 오래된 집은 창문 틈새(풍지판·문풍지)와 뽁뽁이(단열 에어캡)만 붙여도 실내 온도 유지에 큰 도움이 됩니다.',
    ],
  },
  {
    title: '💧 수도요금 — 상하수도 + 물이용부담금',
    summary: '수도 고지서에는 상수도 요금뿐 아니라 하수도 요금과 물이용부담금이 함께 포함됩니다.',
    points: [
      '사용량이 평소보다 갑자기 급증했다면 변기 물탱크 내부 부속이 고장 나 미세하게 물이 새고 있는지 확인해 보세요.',
    ],
  },
];

export const UtilityBillGuidePage = () => {
  return (
    <div className="space-y-8">
      <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-8">
        <div>
          <KnowledgeBreadcrumb subCategory="생활 상식" title="자취방·원룸 공과금 고지서 읽는 법" />
          <header className="border-b border-slate-100 pb-5 dark:border-slate-800">
            <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
              UTILITY BILL &amp; SAVING TIPS • 읽는 시간 약 4분
            </span>
            <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              자취방·원룸 공과금 고지서 읽는 법 &amp; 절약 팁
            </h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              전기·가스·수도 고지서를 받아도 왜 이번 달에 요금이 많이 나왔는지 모르고 넘어가는 경우가 많습니다. 자취생과 1인 가구가 꼭 알아야 할 요금 구조와 이사 당일 공과금 정산 절차까지 정리했습니다.
            </p>
          </header>
        </div>

        <section className="space-y-4">
          {UTILITY_TIPS.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-800/40 space-y-2.5"
            >
              <h2 className="text-base font-bold text-slate-900 dark:text-white">{item.title}</h2>
              <p className="text-xs sm:text-sm font-medium text-indigo-700 dark:text-indigo-300">{item.summary}</p>
              <ul className="list-disc list-inside space-y-1 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {item.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-5 dark:border-emerald-900/50 dark:bg-emerald-950/20 space-y-2">
          <h2 className="text-sm font-bold text-emerald-900 dark:text-emerald-200">
            📦 이사 가는 날 공과금 중도 정산 체크리스트
          </h2>
          <ol className="list-decimal list-inside space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            <li>
              <strong>계량기 사진 촬영:</strong> 퇴실 당일 전기·가스·수도 계량기 숫자를 사진으로 찍어 둡니다.
            </li>
            <li>
              <strong>고객센터 정산 전화:</strong> 한전(123), 지역 도시가스 고객센터, 수도사업소에 전화해 현재 계량기 지침을 불러주면 당일분까지 즉시 정산·납부(가상계좌)할 수 있습니다.
            </li>
            <li>
              <strong>자동이체 해지:</strong> 기존 집에 걸어 둔 공과금 자동이체를 반드시 해지해야 다음 세입자 요금이 빠져나가는 일을 막을 수 있습니다.
            </li>
          </ol>
        </section>
      </article>

      <AdBanner />
      <ToolGuideArticle toolId="utility-bill-guide" />
    </div>
  );
};
