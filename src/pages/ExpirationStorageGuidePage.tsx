import { AdBanner } from '../components/common/AdBanner';
import { ToolGuideArticle } from '../components/common/ToolGuideArticle';
import { KnowledgeBreadcrumb } from '../components/common/KnowledgeBreadcrumb';

const FOOD_GUIDELINES = [
  { item: '우유 (미개봉 냉장)', label: '유통기한 10일 → 소비기한 약 50일', note: '개봉 후에는 냉장 보관해도 2~3일 내 섭취 권장' },
  { item: '계란 (냉장 보관)', label: '산란일 기준 소비기한 약 25~45일', note: '씻지 않은 상태로 뾰족한 쪽이 아래로 가게 보관' },
  { item: '두부 (미개봉 냉장)', label: '유통기한 14일 → 소비기한 약 23일', note: '개봉 후 남으면 깨끗한 물에 잠기게 담아 냉장 보관' },
  { item: '식빵 (실온/냉동)', label: '실온 소비기한 약 20일 (방부제 없는 빵 제외)', note: '남은 식빵은 1장씩 랩에 싸서 바로 냉동 보관 추천' },
];

export const ExpirationStorageGuidePage = () => {
  return (
    <div className="space-y-8">
      <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-8">
        <div>
          <KnowledgeBreadcrumb subCategory="생활 상식" title="소비기한 vs 유통기한 & 보관·폐기 상식" />
          <header className="border-b border-slate-100 pb-5 dark:border-slate-800">
            <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              EXPIRATION &amp; STORAGE GUIDE • 읽는 시간 약 4분
            </span>
            <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              소비기한 vs 유통기한 차이 &amp; 식재료·의약품 보관 상식
            </h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              식품 포장에 적힌 날짜가 ‘소비기한’으로 바뀌면서 헷갈리는 분들이 많습니다. 두 기한의 정확한 차이와 냉장·냉동 보관의 기본 원칙, 그리고 다 못 먹은 약과 화장품을 안전하게 버리는 방법까지 정리했습니다.
            </p>
          </header>
        </div>

        {/* 1. 유통기한 vs 소비기한 */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-800/40 space-y-2">
            <h2 className="font-bold text-slate-900 dark:text-white">🏪 유통기한 (판매 허용 기한)</h2>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              제조일로부터 소비자에게 <strong>‘판매’할 수 있는 기한</strong>입니다. 실제 상하는 시점보다 안전 여유를 크게 두어(품질안전한계기간의 약 60~70%) 잡기 때문에 기한이 지나도 바로 상하지 않는 경우가 많았습니다.
            </p>
          </div>
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-5 dark:border-emerald-900/50 dark:bg-emerald-950/20 space-y-2">
            <h2 className="font-bold text-emerald-900 dark:text-emerald-200">🍽️ 소비기한 (섭취 안전 기한)</h2>
            <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
              포장에 적힌 보관 조건(예: 0~10℃ 냉장)을 지켰을 때 <strong>‘먹어도 건강상 이상이 없는’ 최종 기한</strong>입니다. 따라서 소비기한이 지난 음식은 아까워도 섭취하지 말고 폐기하는 것이 안전합니다.
            </p>
          </div>
        </section>

        {/* 2. 주요 식품별 참고 */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            1. 자주 헷갈리는 대표 식재료 보관·소비 기준 (미개봉 기준)
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {FOOD_GUIDELINES.map((row) => (
              <div
                key={row.item}
                className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900 space-y-1"
              >
                <div className="text-sm font-bold text-slate-900 dark:text-white">{row.item}</div>
                <div className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">{row.label}</div>
                <p className="text-xs text-slate-500 dark:text-slate-400">{row.note}</p>
              </div>
            ))}
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            ※ 모든 소비기한은 <strong>‘미개봉 + 권장 보관온도 준수’</strong> 기준입니다. 한 번 뜯은 식품은 공기와 세균에 노출되므로 기한과 무관하게 가급적 빨리 드세요.
          </p>
        </section>

        {/* 3. 의약품·화장품 */}
        <section className="rounded-2xl border border-amber-200 bg-amber-50/60 p-5 dark:border-amber-900/50 dark:bg-amber-950/20 space-y-2">
          <h2 className="text-sm font-bold text-amber-900 dark:text-amber-200">
            💊 남은 약(폐의약품) &amp; 화장품, 그냥 변기나 하수구에 버리면 안 됩니다
          </h2>
          <ul className="list-disc list-inside space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            <li>
              <strong>폐의약품:</strong> 항생제·소염제 등을 하수구로 버리면 수질 오염과 항생제 내성을 유발합니다. 동네 <strong>약국, 보건소, 주민센터</strong>에 설치된 폐의약품 수거함이나 일부 지자체 우체통 회수 봉투를 이용하세요.
            </li>
            <li>
              <strong>화장품 개봉 후 사용기한:</strong> 화장품 뒷면의 <code>6M</code>, <code>12M</code> 아이콘은 ‘개봉 후 6개월/12개월 이내 사용’을 뜻합니다. 특히 <strong>안약(점안액)</strong>은 개봉 후 한 달이 지나면 세균 번식 위험이 커져 아까워도 버려야 합니다.
            </li>
          </ul>
        </section>
      </article>

      <AdBanner />
      <ToolGuideArticle toolId="expiration-storage-guide" />
    </div>
  );
};
