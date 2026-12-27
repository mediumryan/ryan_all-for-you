import { AdBanner } from '../components/common/AdBanner';
import { ToolGuideArticle } from '../components/common/ToolGuideArticle';
import { KnowledgeBreadcrumb } from '../components/common/KnowledgeBreadcrumb';

const TRAVEL_CHECKS = [
  {
    title: '1. 여권 잔여 유효기간 "최소 6개월 이상" 확인',
    desc: '일본·유럽·동남아 등 많은 국가가 입국 시 여권 유효기간이 3~6개월 이상 남아 있어야 입국을 허용합니다. 항공권 예매 전 여권 만료일을 가장 먼저 확인하세요.',
  },
  {
    title: '2. 해외원화결제(DCC) 차단은 필수!',
    desc: '해외 매장이나 호텔·해외 사이트에서 원화(KRW)로 결제하면 현지 통화 결제보다 3~8%의 추가 환전 수수료가 붙습니다. 카드사 앱에서 "해외원화결제 차단"을 켜두고, 단말기에서 통화를 고를 때도 무조건 현지 통화(USD·JPY·EUR 등)를 선택하세요.',
  },
  {
    title: '3. 트래블카드 vs 신용카드 조합하기',
    desc: '일반 식사·교통·소액 결제는 환전 수수료 우대(100% 환율 우대 등)가 되는 트래블월렛·트래블로그 같은 선불식 카드를 쓰고, 호텔 보증금(디포짓)이나 렌터카 예약처럼 신용 한도가 필요한 곳에는 해외 겸용 신용카드를 챙기는 조합이 가장 안전합니다.',
  },
  {
    title: '4. 통신(eSIM·유심·로밍) & 해외여행자보험',
    desc: 'eSIM은 기존 한국 유심을 뺄 필요가 없어 한국에서 오는 문자·인증번호를 확인하기 편합니다(단, 데이터 로밍 끄기 등 설정 주의). 항공기 지연·휴대품 파손·현지 병원비에 대비해 여행자보험도 출국 전 가입해 두면 든든합니다.',
  },
];

export const OverseasTravelGuidePage = () => {
  return (
    <div className="space-y-8">
      <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-8">
        <div>
          <KnowledgeBreadcrumb subCategory="생활 상식" title="해외여행·출장 전 필수 체크리스트" />
          <header className="border-b border-slate-100 pb-5 dark:border-slate-800">
            <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
              OVERSEAS TRAVEL CHECKLIST • 읽는 시간 약 4분
            </span>
            <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              해외여행·출장 전 필수 체크리스트 (여권·환전·DCC 차단)
            </h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              공항에서 여권 유효기간 때문에 출국이 거절되거나, 해외에서 무심코 원화(KRW)로 결제해 불필요한 수수료를 내는 일이 생각보다 많습니다. 출국 전 반드시 점검해야 할 4가지 핵심 상식을 정리했습니다.
            </p>
          </header>
        </div>

        <section className="space-y-4">
          {TRAVEL_CHECKS.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-800/40 space-y-2"
            >
              <h2 className="text-base font-bold text-slate-900 dark:text-white">{item.title}</h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </section>

        <section className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-5 dark:border-emerald-900/50 dark:bg-emerald-950/20 space-y-2">
          <h2 className="text-sm font-bold text-emerald-900 dark:text-emerald-200">
            🔋 공항 수하물 규정: 보조배터리 &amp; 액체류 핵심 규칙
          </h2>
          <ul className="list-disc list-inside space-y-1 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            <li>
              <strong>보조배터리·리튬이온 기기:</strong> 화재 위험 때문에 부치는 짐(위탁수하물)에 절대 넣으면 안 되며, 반드시 <strong>직접 들고 타는 기내 수하물</strong>로 가져가야 합니다.
            </li>
            <li>
              <strong>기내 반입 액체류:</strong> 스킨·로션·치약 등은 각각 <strong>100ml 이하 용기</strong>에 담아 1L 투명 지퍼백 1개에 넣어야 보안검색대를 통과할 수 있습니다(면세점 구매품은 밀봉 봉투 유지).
            </li>
          </ul>
        </section>
      </article>

      <AdBanner />
      <ToolGuideArticle toolId="overseas-travel-guide" />
    </div>
  );
};
