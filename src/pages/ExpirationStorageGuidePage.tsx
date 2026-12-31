import { AdBanner } from '../components/common/AdBanner';
import { ToolGuideArticle } from '../components/common/ToolGuideArticle';
import { KnowledgeBreadcrumb } from '../components/common/KnowledgeBreadcrumb';

const FOOD_GUIDELINES = [
  { item: '우유 (미개봉 냉장)', label: '유통기한 10일 → 소비기한 약 50일', note: '개봉 후에는 냉장 보관해도 2~3일 내 섭취 권장' },
  { item: '계란 (냉장 보관)', label: '산란일 기준 소비기한 약 25~45일', note: '씻지 않은 상태로 뾰족한 쪽이 아래로 가게 보관' },
  { item: '두부 (미개봉 냉장)', label: '유통기한 14일 → 소비기한 약 23일', note: '개봉 후 남으면 깨끗한 물에 잠기게 담아 냉장 보관' },
  { item: '식빵 (실온/냉동)', label: '실온 소비기한 약 20일 (무방부제 빵 제외)', note: '남은 식빵은 1장씩 랩에 싸서 바로 냉동 보관 추천' },
];

export const ExpirationStorageGuidePage = () => {
  return (
    <div className="space-y-8">
      <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-8">
        <div>
          <KnowledgeBreadcrumb subCategory="생활 상식" title="소비기한 vs 유통기한 & 보관·폐기 상식" />
          <header className="border-b border-slate-100 pb-5 dark:border-slate-800">
            <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              EXPIRATION &amp; STORAGE GUIDE • 읽는 시간 약 5분
            </span>
            <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              소비기한 vs 유통기한 차이 &amp; 식재료·의약품 보관 상식
            </h1>
            <p className="mt-2 text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed">
              냉장고 문을 열었을 때 날짜가 하루 이틀 지난 두부나 우유를 보며 ‘먹어도 괜찮을까, 버려야 할까’ 망설여 본 경험은 누구나 있을 것입니다. 식품 포장의 기준이 ‘유통기한’에서 ‘소비기한’으로 바뀌면서 이러한 고민은 더욱 중요해졌습니다. 두 기한의 정확한 의미와 올바른 보관법, 그리고 남은 약과 화장품을 안전하게 버리는 방법까지 차근차근 짚어봅니다.
            </p>
          </header>
        </div>

        {/* 1. 유통기한 vs 소비기한 */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            1. 유통기한은 ‘마트의 시계’, 소비기한은 ‘내 식탁의 시계’
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            과거에 쓰이던 <strong>유통기한</strong>은 말 그대로 제조일로부터 소비자에게 <strong>‘판매할 수 있는 기한’</strong>을 뜻했습니다. 식품이 실제로 상하기 시작하는 품질안전한계기간의 약 60~70% 수준으로 매우 보수적으로 날짜를 잡았기 때문에, 유통기한이 지났더라도 멀쩡히 먹을 수 있는 경우가 많았습니다. 하지만 많은 소비자가 유통기한을 ‘폐기 기한’으로 오해해 멀쩡한 음식을 버리면서 막대한 음식물 쓰레기가 발생해 왔습니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            이를 개선하기 위해 도입된 <strong>소비기한</strong>은 포장에 적힌 보관 방법(예: 0~10℃ 냉장 보관)을 제대로 지켰을 때 <strong>‘소비자가 섭취해도 건강이나 안전에 이상이 없는 최종 기한’</strong>을 의미합니다. 품질안전한계기간의 80~90% 수준까지 반영하므로 기존 유통기한보다 날짜가 훨씬 넉넉하게 표시됩니다. 반대로 말하면, 소비기한은 말 그대로 먹을 수 있는 마지노선이기 때문에 소비기한마저 지난 식품은 아깝더라도 미련 없이 폐기하는 것이 안전합니다.
          </p>
        </section>

        {/* 2. 주요 식품별 보관법과 흔한 실수 */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            2. 미개봉과 개봉의 결정적 차이, 자주 헷갈리는 식재료 보관법
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            소비기한을 볼 때 가장 주의해야 할 함정은 모든 숫자가 <strong>‘미개봉 상태에서 권장 온도를 지켰을 때’</strong>를 전제로 한다는 점입니다. 예를 들어 미개봉 우유의 냉장 소비기한은 약 50일 안팎으로 길지만, 한 번 뚜껑을 열어 입을 대거나 공기에 노출된 우유는 세균이 번식하기 시작하므로 2~3일 이내에 마시는 것이 좋습니다. 두부 역시 뜯고 남은 것은 그냥 두면 금세 쉬어버리므로 밀폐 용기에 깨끗한 물을 채워 두부가 잠기도록 보관하고 매일 물을 갈아주어야 합니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            주방에서 흔히 저지르는 보관 실수도 많습니다. 우유나 계란을 냉장고 문 쪽 선반에 두는 경우가 많은데, 문 쪽은 여닫을 때마다 바깥의 따뜻한 공기와 만나 온도 변화가 가장 심한 곳입니다. 신선도를 유지하려면 냉장고 안쪽 깊숙한 곳에 두는 편이 훨씬 유리합니다. 계란은 껍데기에 있는 천연 보호막(큐티클층)이 물에 씻으면 벗겨져 세균이 침투하기 쉬우므로 씻지 않은 채로 뾰족한 부분이 아래로 향하게 보관하세요. 또한 먹다 남은 식빵을 냉장실에 넣으면 수분이 빠져나가며 전분이 딱딱해지는 ‘노화’가 가장 빠르게 진행되므로, 당장 먹을 분량이 아니라면 한 장씩 랩이나 지퍼백에 소분해 바로 냉동실에 넣는 것이 맛과 신선도를 지키는 비결입니다.
          </p>

          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                <tr>
                  <th className="px-4 py-3 font-bold">품목</th>
                  <th className="px-4 py-3 font-bold">참고 소비기한 (미개봉 기준)</th>
                  <th className="px-4 py-3 font-bold">보관 핵심 팁</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                {FOOD_GUIDELINES.map((row) => (
                  <tr key={row.item} className="bg-white dark:bg-slate-900">
                    <td className="px-4 py-3 font-bold text-slate-900 dark:text-white whitespace-nowrap">{row.item}</td>
                    <td className="px-4 py-3 text-emerald-700 dark:text-emerald-400 font-medium">{row.label}</td>
                    <td className="px-4 py-3 text-slate-600 dark:text-slate-300">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 3. 의약품·화장품 */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            3. 남은 약과 화장품, 무심코 버리면 환경과 건강을 해칩니다
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            먹다 남은 감기약이나 항생제를 종량제 봉투에 버리거나 알약을 변기·싱크대에 흘려보내는 경우가 의외로 많습니다. 하지만 약물 성분이 하수구나 토양으로 흘러 들어가면 수질을 오염시킬 뿐 아니라, 항생제 내성균이 생겨 결국 우리 건강을 위협하는 부메랑으로 돌아옵니다. 유효기간이 지난 <strong>폐의약품</strong>은 알약의 경우 포장재를 뜯어 한데 모으고, 가루약이나 물약은 봉지·병 그대로 동네 <strong>약국, 보건소, 주민센터</strong>에 비치된 폐의약품 수거함에 넣어야 안전하게 소각 처리됩니다. 최근에는 일부 지자체에서 우체통 회수 봉투 서비스도 운영하고 있으니 거주지 안내를 확인해 보세요.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            화장품과 안약 역시 사용기한을 꼼꼼히 따져야 합니다. 화장품 뒷면에 뚜껑이 열린 단지 모양과 함께 적힌 <code>6M</code>, <code>12M</code> 표시는 ‘개봉 후 6개월(12개월) 이내 사용’을 뜻하는 기호(PAO)입니다. 특히 <strong>안약(점안액)</strong>은 겉면에 사용기한이 1년 이상 남아 있더라도, 한 번 뚜껑을 딴 뒤에는 한 달이 지나면 세균 번식 위험이 급격히 높아지므로 눈 건강을 위해 아까워도 반드시 폐기해야 합니다.
          </p>
        </section>

        {/* 4. 마무리 */}
        <section className="rounded-2xl border border-amber-200 bg-amber-50/60 p-5 dark:border-amber-900/50 dark:bg-amber-950/20 space-y-2">
          <h2 className="text-base font-bold text-amber-900 dark:text-amber-200">
            🗓️ 냉장고 ‘선입선출’과 네임펜 한 자루의 힘
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            식재료나 약을 뜯은 날, 포장에 네임펜으로 <strong>개봉 날짜</strong>를 쓱 적어두는 것만으로도 불필요한 폐기를 크게 줄일 수 있습니다. 새로 사 온 식재료는 기존 재료 뒤쪽에 배치하는 ‘선입선출’ 습관만 들여도 훨씬 안전하고 알뜰한 주방 관리가 가능해집니다.
          </p>
        </section>
      </article>

      <AdBanner />
      <ToolGuideArticle toolId="expiration-storage-guide" />
    </div>
  );
};
