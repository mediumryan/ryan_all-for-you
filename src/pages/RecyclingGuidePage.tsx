import { AdBanner } from '../components/common/AdBanner';
import { ToolGuideArticle } from '../components/common/ToolGuideArticle';
import { KnowledgeBreadcrumb } from '../components/common/KnowledgeBreadcrumb';

const CONFUSING_ITEMS = [
  {
    item: '즉석밥(햇반) 용기',
    verdict: '대부분 일반쓰레기 (종량제)',
    badgeClass: 'bg-slate-700',
    reason: '여러 플라스틱 재질(OTHER)이 섞인 복합재질인 경우가 많아 재활용 선별이 어렵습니다. 제조사 전용 수거 캠페인 외에는 종량제 봉투에 버리는 것이 원칙입니다.',
  },
  {
    item: '기름·양념 묻은 배달 플라스틱 용기',
    verdict: '세척 가능하면 플라스틱 / 안 지워지면 일반쓰레기',
    badgeClass: 'bg-amber-600',
    reason: '고추기름이나 붉은 양념이 배어 물로 헹궈도 지워지지 않는다면 재활용품 오염을 막기 위해 종량제 봉투로 버려야 합니다.',
  },
  {
    item: '마트·카드 영수증 (감열지)',
    verdict: '일반쓰레기 (종량제)',
    badgeClass: 'bg-slate-700',
    reason: '영수증은 일반 종이가 아니라 화학 코팅된 감열지이므로 종이류 분리수거함에 넣으면 안 됩니다.',
  },
  {
    item: '젤 형태 아이스팩 / 물 아이스팩',
    verdict: '물 = 하수구 버리고 비닐 분리 / 젤 = 통째로 종량제',
    badgeClass: 'bg-indigo-600',
    reason: '고흡수성 수지(젤)를 싱크대에 버리면 미세플라스틱 오염과 배수관 막힘을 유발합니다. 반드시 통째로 종량제에 버리거나 전용 수거함에 넣으세요.',
  },
  {
    item: '깨진 유리 · 도자기 · 사기그릇',
    verdict: '재활용 불가 (신문지에 싸서 종량제 또는 불연성 마대)',
    badgeClass: 'bg-rose-600',
    reason: '내열유리·도자기는 유리병과 녹는 온도가 달라 재활용이 안 됩니다. 수거 작업자가 다치지 않게 신문지로 두껍게 감싸 배출하세요.',
  },
  {
    item: '코팅된 전단지 · 비닐 코팅 종이컵',
    verdict: '종이류 X → 일반쓰레기 (단, 종이컵 전용 수거함은 가능)',
    badgeClass: 'bg-slate-700',
    reason: '표면에 비닐 코팅이 되어 있거나 안쪽이 방수 코팅된 종이는 일반 폐지와 섞이면 재활용 공정을 망가뜨립니다.',
  },
];

export const RecyclingGuidePage = () => {
  return (
    <div className="space-y-8">
      <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-8">
        <div>
          <KnowledgeBreadcrumb subCategory="생활 상식" title="헷갈리는 분리배출 품목 총정리" />
          <header className="border-b border-slate-100 pb-5 dark:border-slate-800">
            <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              RECYCLING &amp; WASTE GUIDE • 읽는 시간 약 3분
            </span>
            <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              헷갈리는 분리배출 품목 총정리 (종량제 vs 재활용)
            </h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              분리배출의 핵심 원칙은 ‘비우고, 헹구고, 분리하고, 섞지 않는다’입니다. 재활용될 줄 알고 넣었지만 사실은 일반쓰레기(종량제)로 버려야 하는 대표적인 헷갈리는 품목들을 한눈에 정리했습니다.
            </p>
          </header>
        </div>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {CONFUSING_ITEMS.map((row) => (
            <div
              key={row.item}
              className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-800/40 space-y-2.5"
            >
              <h2 className="text-base font-bold text-slate-900 dark:text-white">{row.item}</h2>
              <span className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-bold text-white ${row.badgeClass}`}>
                {row.verdict}
              </span>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{row.reason}</p>
            </div>
          ))}
        </section>

        <section className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-5 dark:border-emerald-900/50 dark:bg-emerald-950/20 space-y-1.5">
          <h2 className="text-sm font-bold text-emerald-900 dark:text-emerald-200">
            ♻️ 투명 페트병 별도 배출 4단계
          </h2>
          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            생수·음료수 투명 페트병은 고품질 재생섬유 원료가 됩니다. <strong>내용물 비우기 → 라벨(비닐) 떼기 → 찌그러뜨려 뚜껑 닫기 → 유색 플라스틱과 구분해 투명 페트병 전용함에 넣기</strong>를 기억하세요.
          </p>
        </section>
      </article>

      <AdBanner />
      <ToolGuideArticle toolId="recycling-guide" />
    </div>
  );
};
