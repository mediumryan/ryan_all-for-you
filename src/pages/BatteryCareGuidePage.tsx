import { AdBanner } from '../components/common/AdBanner';
import { ToolGuideArticle } from '../components/common/ToolGuideArticle';
import { KnowledgeBreadcrumb } from '../components/common/KnowledgeBreadcrumb';

const BATTERY_RULES = [
  {
    title: '1. 0% 완전 방전과 100% 방치는 피하고 20~80% 유지',
    desc: '스마트폰과 노트북의 리튬이온 배터리는 0%에 가까워지거나 100% 상태로 오래 꽂혀 있을 때 화학적 스트레스를 가장 많이 받습니다. 최근 기기들이 제공하는 "80~85% 충전 제한" 기능을 켜두면 수명 연장에 큰 도움이 됩니다.',
  },
  {
    title: '2. 배터리 수명의 최대 적은 "충전 중 고온 발열"',
    desc: '고속 충전을 하면서 고사양 게임을 하거나 두꺼운 케이스를 낀 채 이불·자동차 대시보드처럼 뜨거운 곳에 두면 온도가 급상승해 배터리 효율이 빠르게 떨어집니다.',
  },
  {
    title: '3. 서랍에 오래 보관할 기기는 50% 정도 충전 후 전원 끄기',
    desc: '안 쓰는 태블릿이나 예비 폰을 0% 상태로 몇 달간 방치하면 완전 방전으로 배터리가 부풀거나(스웰링) 아예 켜지지 않을 수 있습니다. 50% 내외로 충전한 뒤 전원을 꺼서 서늘한 곳에 보관하세요.',
  },
];

export const BatteryCareGuidePage = () => {
  return (
    <div className="space-y-8">
      <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-8">
        <div>
          <KnowledgeBreadcrumb subCategory="디지털 상식" title="배터리 수명 오래 쓰는 충전 & 발열 관리" />
          <header className="border-b border-slate-100 pb-5 dark:border-slate-800">
            <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              BATTERY CARE &amp; CHARGING BASICS • 읽는 시간 약 3분
            </span>
            <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              스마트폰·노트북 배터리 수명 오래 쓰는 충전 &amp; 발열 관리
            </h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              예전 니켈 배터리 시절의 “완전 방전 후 100% 완충해야 좋다”는 속설은 리튬이온 배터리에서는 오히려 수명을 깎는 행동입니다. 스마트폰과 노트북 배터리를 오래 건강하게 쓰는 과학적인 관리 상식을 정리했습니다.
            </p>
          </header>
        </div>

        <section className="space-y-4">
          {BATTERY_RULES.map((rule) => (
            <div
              key={rule.title}
              className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-800/40 space-y-2"
            >
              <h2 className="text-base font-bold text-slate-900 dark:text-white">{rule.title}</h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{rule.desc}</p>
            </div>
          ))}
        </section>

        <section className="rounded-2xl border border-indigo-200 bg-indigo-50/60 p-5 dark:border-indigo-900/50 dark:bg-indigo-950/20 space-y-2">
          <h2 className="text-sm font-bold text-indigo-900 dark:text-indigo-200">
            🔌 충전기·케이블 고를 때 알아두면 좋은 상식
          </h2>
          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            노트북이나 최신 스마트폰에 고출력 <strong>USB-PD 충전기</strong>를 꽂아도 기기가 스스로 허용 가능한 최대 전력만 끌어다 쓰므로 고장 나지 않습니다. 다만 저가 비인증 충전기는 전압 안정성이 떨어질 수 있으므로 KC 인증 및 정품/공인 브랜드(USB-IF 인증 등) 제품을 사용하는 것이 안전합니다.
          </p>
        </section>
      </article>

      <AdBanner />
      <ToolGuideArticle toolId="battery-care-guide" />
    </div>
  );
};
