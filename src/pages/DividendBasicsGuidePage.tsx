import { AdBanner } from '../components/common/AdBanner';
import { ToolGuideArticle } from '../components/common/ToolGuideArticle';
import { KnowledgeBreadcrumb } from '../components/common/KnowledgeBreadcrumb';

const TIMELINE_STEPS = [
  {
    step: 'STEP 1',
    title: '배당 매수 마감일 (배당기준일 2영업일 전)',
    desc: '한국 주식은 매수 후 실제 주주명부에 오르기까지 2영업일(T+2)이 걸립니다. 따라서 배당기준일 최소 2영업일 전 장 마감까지 주식을 보유해야 배당을 받을 권리가 생깁니다.',
    badge: 'bg-indigo-600',
  },
  {
    step: 'STEP 2',
    title: '배당락일 (배당기준일 1영업일 전)',
    desc: '배당받을 권리가 사라지는 날입니다. 이날 주식을 사면 이번 배당은 못 받으며, 보통 주가도 배당금만큼 이론적으로 하락해 출발합니다(배당락).',
    badge: 'bg-amber-600',
  },
  {
    step: 'STEP 3',
    title: '배당기준일 (주주명부 확정일)',
    desc: '회사가 배당을 지급할 주주를 공식적으로 확정하는 날입니다. 12월 결산 법인은 보통 12월 말(또는 최근 배당절차 개선에 따라 2~3월 주총 이후)로 지정합니다.',
    badge: 'bg-emerald-600',
  },
  {
    step: 'STEP 4',
    title: '배당금 지급일',
    desc: '주주총회 승인 후 보통 1개월 이내(연말 배당의 경우 다음 해 4월경)에 증권사 계좌로 세후 배당금이 입금됩니다.',
    badge: 'bg-slate-700',
  },
];

export const DividendBasicsGuidePage = () => {
  return (
    <div className="space-y-8">
      <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-8">
        <div>
          <KnowledgeBreadcrumb subCategory="경제 / 주식" title="배당주 투자 기초: 배당기준일·배당락일" />
          <header className="border-b border-slate-100 pb-5 dark:border-slate-800">
            <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
              DIVIDEND INVESTING BASICS • 읽는 시간 약 4분
            </span>
            <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              배당주 투자 기초: 배당기준일·배당락일·배당세금
            </h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              배당금을 받으려면 정확히 며칠까지 주식을 사야 할까요? 주식 초보자가 가장 자주 헷갈리는 T+2 결제일 원리부터 배당락일 주가 움직임, 배당소득세 15.4%와 금융소득종합과세 기준까지 정리했습니다.
            </p>
          </header>
        </div>

        {/* 1. 배당 타임라인 */}
        <section className="space-y-4">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            1. 배당금이 내 통장에 들어오기까지 4단계 타임라인
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {TIMELINE_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-800/40 space-y-2"
              >
                <span className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-bold text-white ${item.badge}`}>
                  {item.step}
                </span>
                <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">{item.title}</h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
          <p className="rounded-xl border border-amber-200 bg-amber-50/60 p-3.5 text-xs text-amber-800 dark:border-amber-900/50 dark:bg-amber-950/20 dark:text-amber-200">
            ⚠️ <strong>선배당액 후기준일 제도 주의:</strong> 최근 많은 국내 상장사(금융주·지주사 등)가 배당기준일을 12월 말이 아닌 <strong>다음 해 2~3월</strong>로 변경하고 있습니다. 매수 전 반드시 전자공시(DART)나 증권사 앱에서 해당 기업의 배당기준일을 확인하세요.
          </p>
        </section>

        {/* 2. 배당 세금 및 절세 팁 */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            2. 배당금 세금 15.4%와 금융소득종합과세
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
            <div className="rounded-2xl border border-slate-200 p-5 dark:border-slate-700 space-y-2">
              <h3 className="font-bold text-slate-900 dark:text-white">국내·미국 배당소득세 (15.4% / 15%)</h3>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                국내 주식 배당금은 지급 시 <strong>15.4%(소득세 14% + 지방소득세 1.4%)</strong>를 원천징수한 뒤 입금됩니다. 미국 주식은 미국 현지에서 15%를 떼고 들어오므로 한국에서 추가 원천징수는 없지만, 연간 금융소득 합산에는 포함됩니다.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 p-5 dark:border-slate-700 space-y-2">
              <h3 className="font-bold text-slate-900 dark:text-white">연간 2,000만원 초과 시 종합과세 주의</h3>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                예·적금 이자와 배당소득 합계가 <strong>연 2,000만원을 초과</strong>하면 다음 해 5월 종합소득세 신고 대상이 되어 다른 근로·사업소득과 합산 과세됩니다. 또한 건강보험료 피부양자 탈락 기준(연 2,000만원)에도 영향을 주므로 ISA·연금계좌를 병행하는 것이 유리합니다.
              </p>
            </div>
          </div>
        </section>
      </article>

      <AdBanner />
      <ToolGuideArticle toolId="dividend-basics-guide" />
    </div>
  );
};
