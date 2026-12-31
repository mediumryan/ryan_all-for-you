import { AdBanner } from '../components/common/AdBanner';
import { ToolGuideArticle } from '../components/common/ToolGuideArticle';
import { KnowledgeBreadcrumb } from '../components/common/KnowledgeBreadcrumb';

const CONFUSING_ITEMS = [
  {
    item: '즉석밥(햇반) 용기',
    verdict: '일반쓰레기 (종량제)',
    reason: '여러 플라스틱 재질(OTHER)이 섞인 복합재질인 경우가 많아 선별이 어렵습니다. 제조사 전용 수거 캠페인 외에는 종량제 봉투에 버립니다.',
  },
  {
    item: '양념·기름 배인 배달 용기',
    verdict: '안 지워지면 일반쓰레기',
    reason: '고추기름이나 붉은 양념이 배어 물로 헹궈도 지워지지 않는다면 재활용품 오염을 막기 위해 종량제 봉투로 버려야 합니다.',
  },
  {
    item: '마트·카드 영수증',
    verdict: '일반쓰레기 (종량제)',
    reason: '영수증은 일반 종이가 아니라 화학 코팅된 감열지이므로 종이류 분리수거함에 넣으면 안 됩니다.',
  },
  {
    item: '젤 형태 아이스팩',
    verdict: '통째로 일반쓰레기',
    reason: '고흡수성 수지(젤)를 싱크대에 버리면 미세플라스틱 오염과 배수관 막힘을 유발합니다. 물 아이스팩만 뜯어 물을 버리고 비닐을 분리하세요.',
  },
  {
    item: '깨진 유리 · 도자기 · 사기그릇',
    verdict: '재활용 불가 (신문지 포장)',
    reason: '내열유리·도자기는 일반 유리병과 녹는 온도가 달라 재활용이 안 됩니다. 수거자가 다치지 않게 신문지로 싸서 종량제나 불연성 마대에 버립니다.',
  },
  {
    item: '코팅 전단지 · 종이컵',
    verdict: '대부분 일반쓰레기',
    reason: '표면에 비닐 코팅이 되어 있거나 방수 코팅된 종이는 일반 폐지와 섞이면 재활용 공정을 망가뜨립니다(단, 종이컵 전용 수거함은 가능).',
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
              RECYCLING &amp; WASTE GUIDE • 읽는 시간 약 4분
            </span>
            <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              헷갈리는 분리배출 품목 총정리 (종량제 vs 재활용)
            </h1>
            <p className="mt-2 text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed">
              환경을 생각해 꼼꼼하게 분리수거함에 넣었는데, 정작 재활용 선별장에서는 그대로 일반쓰레기로 분류되어 소각·매립되는 품목이 생각보다 많습니다. 잘못 넣은 쓰레기 하나가 멀쩡한 재활용품 한 묶음을 통째로 오염시키기도 하는 만큼, 헷갈리기 쉬운 품목들의 정확한 배출 기준을 정리해 드립니다.
            </p>
          </header>
        </div>

        {/* 1. 분리배출 4대 원칙 */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            1. ‘선한 의도’가 오히려 재활용을 방해할 때
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            분리배출의 가장 기본적인 4대 원칙은 <strong>‘비우고, 헹구고, 분리하고, 섞지 않는다’</strong>입니다. 재활용품은 수거된 뒤 선별장에서 파쇄·세척·용융 과정을 거쳐 새로운 원료로 태어납니다. 이때 음식물이나 기름, 전혀 다른 재질의 부품이 섞여 있으면 기계가 고장 나거나 재생 원료의 품질이 급격히 떨어져 결국 전량 폐기해야 하는 상황이 벌어집니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            특히 배달 음식을 시켜 먹고 남은 플라스틱 용기가 대표적인 고민거리입니다. 맑은 국물이나 가벼운 소스가 묻은 용기는 물로 가볍게 헹구어 플라스틱으로 배출하면 됩니다. 하지만 마라탕, 김치찌개, 떡볶이처럼 <strong>고추기름과 붉은 양념이 플라스틱에 깊게 배어 물로 씻어도 지워지지 않는 경우</strong>에는 억지로 재활용함에 넣지 말고 일반 종량제 봉투에 버리는 것이 원칙입니다. 오염된 용기 하나 때문에 깨끗한 플라스틱까지 함께 버려지는 것을 막기 위해서입니다.
          </p>
        </section>

        {/* 2. 헷갈리는 대표 품목 */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            2. 재활용인 줄 알았는데 ‘일반쓰레기’인 대표 품목 6가지
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            일상에서 가장 자주 혼동되는 품목 중 하나가 <strong>즉석밥(햇반) 용기</strong>입니다. 겉보기에 단단한 흰색 플라스틱이지만, 산소와 수분을 차단하기 위해 여러 종류의 플라스틱(OTHER)을 겹쳐 만든 복합재질인 경우가 많아 일반 플라스틱과 섞어 녹일 수 없습니다. 따라서 제조사의 전용 수거함에 보내는 경우가 아니라면 종량제 봉투에 버려야 합니다. 마트나 카페에서 받는 <strong>영수증</strong> 역시 일반 종이가 아니라 열에 반응하는 화학 약품이 코팅된 ‘감열지’이므로 종이류에 넣으면 안 됩니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            신선식품 배송에 따라오는 <strong>아이스팩</strong>도 내용물을 꼭 확인해야 합니다. 100% 물로 채워진 아이스팩은 가위로 뜯어 물을 하수구에 버린 뒤 겉 비닐만 분리배출하면 되지만, 말랑말랑한 <strong>젤 형태(고흡수성 수지)</strong>는 일종의 미세플라스틱이므로 절대 싱크대에 흘려보내면 안 됩니다. 배수관이 막히고 수질이 오염되므로 통째로 종량제 봉투에 넣거나 아파트 내 전용 수거함을 이용하세요. 또한 깨진 유리컵이나 도자기, 사기그릇은 일반 유리병과 녹는 온도가 달라 재활용이 불가능하므로, 수거 작업자가 다치지 않도록 신문지로 두껍게 감싸 종량제 봉투(지역에 따라 불연성 마대)로 배출해야 합니다.
          </p>

          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                <tr>
                  <th className="px-4 py-3 font-bold">품목</th>
                  <th className="px-4 py-3 font-bold">배출 구분</th>
                  <th className="px-4 py-3 font-bold">이유 및 주의사항</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                {CONFUSING_ITEMS.map((row) => (
                  <tr key={row.item} className="bg-white dark:bg-slate-900">
                    <td className="px-4 py-3 font-bold text-slate-900 dark:text-white whitespace-nowrap">{row.item}</td>
                    <td className="px-4 py-3 font-semibold text-indigo-700 dark:text-indigo-400 whitespace-nowrap">{row.verdict}</td>
                    <td className="px-4 py-3 text-slate-600 dark:text-slate-300">{row.reason}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 3. 투명 페트병 */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            3. 투명 페트병 별도 배출, 왜 그렇게 강조될까?
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            생수나 음료수가 담겼던 맑은 투명 페트병은 일반 유색 플라스틱과 섞이지 않고 깨끗하게 모이면 의류나 가방을 만드는 고품질 재생섬유(rPET) 원료로 재탄생합니다. 이를 위해 반드시 <strong>내용물을 비우고, 겉면의 비닐 라벨을 떼어낸 뒤, 발로 밟거나 손으로 찌그러뜨려 부피를 줄인 다음 뚜껑을 닫아</strong> 투명 페트병 전용함에 넣어야 합니다. 간혹 “뚜껑은 재질이 다른데 빼야 하지 않나요?”라고 묻는 경우가 있지만, 선별 공정에서 물에 띄워 비중 차이로 쉽게 분리할 수 있으며 오히려 뚜껑을 닫아야 운반 중 페트병 내부로 이물질이 들어가는 것을 막을 수 있습니다.
          </p>
        </section>

        {/* 4. 마무리 */}
        <section className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-5 dark:border-emerald-900/50 dark:bg-emerald-950/20 space-y-2">
          <h2 className="text-base font-bold text-emerald-900 dark:text-emerald-200">
            ♻️ 헷갈릴 때 떠올리는 단 하나의 기준
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            분리수거함 앞에서 “이게 재활용이 될까?” 고민될 때는 <strong>‘단일 재질로 깨끗하게 분리할 수 있는가’</strong>를 떠올려 보세요. 다른 재질이 단단히 붙어 있거나 기름·음식물이 지워지지 않는다면 과감히 종량제 봉투에 버리는 것이 오히려 전체 재활용률을 높이는 가장 현명한 방법입니다.
          </p>
        </section>
      </article>

      <AdBanner />
      <ToolGuideArticle toolId="recycling-guide" />
    </div>
  );
};
