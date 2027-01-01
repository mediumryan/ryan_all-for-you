import { AdBanner } from '../components/common/AdBanner';
import { ToolGuideArticle } from '../components/common/ToolGuideArticle';
import { KnowledgeBreadcrumb } from '../components/common/KnowledgeBreadcrumb';

export const YearEndTaxGuidePage = () => {
  return (
    <div className="space-y-8">
      <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-8">
        <div>
          <KnowledgeBreadcrumb subCategory="경제 / 주식" title="연말정산 소득공제 vs 세액공제 핵심 정리" />
          <header className="border-b border-slate-100 pb-5 dark:border-slate-800">
            <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
              YEAR-END TAX SETTLEMENT GUIDE • 읽는 시간 약 5분
            </span>
            <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              연말정산 소득공제 vs 세액공제 핵심 정리 &amp; 환급액 늘리는 실전 전략
            </h1>
            <p className="mt-3 text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 leading-7">
              매년 1월이 되면 회사 게시판에는 연말정산 서류 제출 안내가 붙고, 국세청 홈택스에서는 간소화 자료를 내려받으라는 알림이 옵니다. 그런데 막상 소득공제 신고서를 펼치면 &ldquo;소득공제&rdquo;와 &ldquo;세액공제&rdquo;라는 비슷한 이름의 항목이 잔뜩 나와 어디에 무엇을 적어야 할지 헷갈리기 쉽습니다. 두 단어는 이름만 닮았을 뿐 세금을 줄이는 방식이 완전히 다르고, 내 총급여와 지출 내역에 따라 유불리도 갈립니다. 계산 구조부터 카드 황금비율, 놓치기 쉬운 공제 항목, 간소화 서비스에서 빠지는 자료까지 한 번에 정리했습니다.
            </p>
          </header>
        </div>

        {/* 1. 소득공제와 세액공제의 계산 구조 차이 */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            1. 소득공제와 세액공제는 &lsquo;어디서 빼느냐&rsquo;가 다르다
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            연말정산은 한 해 동안 회사가 급여를 줄 때 미리 떼어 간 세금(기납부세액)과, 1년치 소득·지출을 모두 따져 계산한 진짜 세금(결정세액)을 비교하는 절차입니다. 미리 낸 세금이 더 많으면 차액을 돌려받고(환급), 적게 냈으면 더 냅니다. 이때 결정세액을 줄이는 방법이 두 갈래인데, 먼저 과세표준을 낮추는 <strong>소득공제</strong>와, 산출세액에서 직접 빼는 <strong>세액공제</strong>입니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            계산 순서를 따라가 보면 차이가 분명해집니다. 총급여에서 근로소득공제와 인적공제·연금보험료공제 같은 소득공제를 차감해 <strong>과세표준</strong>을 구하고, 여기에 6%에서 45%까지 이어지는 누진세율을 곱해 <strong>산출세액</strong>을 냅니다. 그리고 그 산출세액에서 근로소득세액공제·연금계좌세액공제·의료비세액공제 등을 빼는 것이 <strong>세액공제</strong>입니다. 즉 소득공제 100만 원은 &ldquo;과세표준 100만 원&rdquo;을 줄이는 것이라 내가 속한 세율 구간만큼, 예를 들어 과세표준이 15% 구간이라면 15만 원만 세금이 줄어듭니다. 반면 세액공제 100만 원은 산출세액에서 100만 원을 그대로 빼므로 세금이 정확히 100만 원 줄어듭니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            그래서 세율 구간이 높은 고소득자는 소득공제의 체감 효과가 커지고, 과세표준이 낮아 세율이 낮은 사회초년생은 세액공제가 훨씬 효율적입니다. 예를 들어 연봉 3,000만 원대 직장인이 연금저축에 300만 원을 넣으면 15%인 45만 원을 세액공제로 바로 돌려받지만, 같은 돈을 소득공제 항목에 넣었다면 세율 6% 구간에서는 18만 원 정도만 줄어드는 셈입니다. 어느 항목이 소득공제인지 세액공제인지 구분하는 것만으로도 내 지출을 어디에 배치할지 판단이 쉬워집니다.
          </p>
        </section>

        {/* 2. 신용카드·체크카드 황금비율 */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            2. 신용카드·체크카드 황금비율: 총급여 25% 기준으로 나눠 쓴다
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            가장 많은 직장인이 신경 쓰는 신용카드 등 사용금액 소득공제는 &ldquo;쓴 만큼 다 돌려주는&rdquo; 제도가 아닙니다. 신용카드·체크카드·현금영수증·직불카드 사용액을 모두 합친 금액에서 <strong>총급여의 25%</strong>를 넘는 부분만 공제 대상이 됩니다. 그런데 공제율이 결제 수단마다 다릅니다. <strong>신용카드는 15%</strong>, <strong>체크카드·현금영수증·직불카드는 30%</strong>, 전통시장과 대중교통은 40%입니다. 같은 100만 원을 써도 체크카드로 쓰면 신용카드의 두 배인 30만 원이 과세표준에서 빠지는 구조입니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            여기서 널리 알려진 <strong>&lsquo;황금비율&rsquo;</strong>이 나옵니다. 총급여 4,000만 원인 직장인이라면 25%인 1,000만 원까지는 신용카드로 써서 포인트·마일리지 같은 카드 혜택을 챙기고, 그 이후 지출은 체크카드나 현금영수증으로 돌려 공제율 30%를 받는 것이 유리합니다. 다만 공제액에는 한도가 있어서 총급여 7,000만 원 이하는 연 300만 원, 7,000만 원 초과는 연 250만 원이 기본 한도이고, 전통시장·대중교통·문화체육 사용분은 별도 추가 한도(7,000만 원 이하 300만 원, 초과 200만 원)로 더 받을 수 있습니다. 한도를 이미 채운 뒤의 지출은 공제액이 더 늘지 않으므로, 남은 연말 지출은 카드사 프로모션이나 적립 혜택이 좋은 수단을 고르는 편이 낫습니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            실수하기 쉬운 지점도 있습니다. 월세 세액공제를 받은 월세액은 신용카드 등 사용금액 소득공제에 넣을 수 없어 같은 지출이라도 둘 중 하나만 선택해야 하므로, 공제율이 훨씬 큰 월세 세액공제를 택하는 편이 유리합니다. 반면 병원비는 카드로 결제해도 의료비 세액공제와 카드 소득공제를 각각 챙길 수 있습니다. 또 배우자나 부모가 쓴 의료비·카드는 소득이 적은 쪽이나 기준에 맞는 사람에게 몰아주는 편이 공제액이 커지므로, 연말에 가족 지출 명세를 한 번 정리해 두면 좋습니다. 맞벌이 부부가 각자 쓴 카드 사용액을 한 사람에게 합쳐 공제받을 수 없다는 점도 기억해 두세요.
          </p>
        </section>

        {/* 3. 대표 세액공제 */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            3. 세액공제로 환급액을 직접 키우는 4가지: 연금·월세·의료비·교육비
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            세액공제는 산출세액에서 곧바로 빠지므로 환급액에 미치는 영향이 가장 직접적입니다. 대표 주자는 <strong>연금저축·IRP</strong>입니다. 연금저축은 연 600만 원, 여기에 IRP를 합치면 최대 900만 원까지 세액공제 한도가 주어지고, 공제율은 총급여 5,500만 원 이하면 15%, 초과하면 12%입니다(지방소득세를 포함하면 각각 16.5%, 13.2%). 총급여 4,000만 원인 사람이 연금저축과 IRP에 합쳐 900만 원을 넣으면 최대 148만 5,000원을 돌려받는 것입니다. 단, 납입한 해의 12월 31일까지 들어가 있어야 그 해 공제를 받을 수 있고, 중도에 해지하면 받았던 세액공제를 도로 토해내야 하므로 여유 자금으로 넣어야 합니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            <strong>월세 세액공제</strong>도 놓치면 아까운 항목입니다. 총급여 8,000만 원 이하 무주택 근로자가 국민주택 규모(또는 기준시가 4억 원 이하) 주택에 살며 월세를 냈다면, 총급여 5,500만 원 이하 17%, 5,500만~8,000만 원 15%의 공제율이 연간 1,000만 원 한도로 적용됩니다. 월세 60만 원을 내는 총급여 5,000만 원 직장인이라면 연 720만 원의 17%인 약 122만 원을 세액공제받습니다. 조건은 까다롭지 않지만 임대차 계약서, 주민등록등본, 월세 이체 내역을 회사에 제출해야 하니 준비해 두어야 합니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            <strong>의료비</strong>는 총급여의 3%를 넘는 금액부터 15%를 세액공제합니다. 총급여 4,000만 원이면 120만 원을 넘는 병원비부터 공제 대상이 되므로, 한 해 병원비가 이보다 적다면 부모님·자녀 진료비를 내가 부담하고 공제 대상자로 올리는 방법을 고려해 볼 수 있습니다. <strong>교육비</strong>도 초등·중등·고등·대학생 자녀의 교육비와 본인의 대학(원) 등록금에 15%가 적용되며, 직장인 본인의 대학원 학자금은 한도 없이 공제됩니다. 지출 성격이 애매한 항목(안경점, 산후조리원, 보청기, 장애인 보조기구 구입비)도 의료비 세액공제 대상이니 영수증을 버리지 말고 챙기세요.
          </p>
        </section>

        {/* 4. 간소화 서비스 누락 항목 */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            4. 간소화 서비스에서 자주 빠지는 항목, 여기서 확인한다
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            국세청 홈택스의 <strong>연말정산 간소화 서비스</strong>는 매년 1월 중순쯤 열려, 병원비·카드 사용액·보험료 대부분을 자동으로 모아 줍니다. 하지만 이 자료는 모든 지출을 다 잡아 주지 않습니다. 가장 대표적인 누락 항목이 <strong>안경·콘택트렌즈 구입비</strong>입니다. 시력 교정용 안경과 렌즈는 의료비 세액공제 대상이지만, 간소화 자료에는 잡히지 않는 경우가 많아 안경원에서 받은 영수증이나 계산서를 직접 첨부해야 합니다(연 50만 원 한도, 시력 교정 목적에 한함).
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            다음으로 <strong>현금영수증 누락분</strong>입니다. 현금영수증을 발급받지 않고 현금이나 계좌이체로 낸 지출, 또는 카드사·국세청에 등록되지 않은 결제는 사용액이 빠져 있으므로 홈택스의 &lsquo;현금영수증·신용카드 소득공제 신고&rsquo; 화면에서 직접 추가해 공제액을 늘릴 수 있습니다. <strong>기부금 영수증</strong>도 종교단체나 소규모 단체의 기부금은 자동으로 올라오지 않습니다. 이 밖에 장애인 보조기구, 산후조리원은 미리 영수증을 챙겨야 하고, 전통시장·대중교통 사용분도 카드사 자료 집계 시점에 따라 일부 빠질 수 있으니 제출 전 항목별로 한 번 훑어보는 것이 좋습니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            자료가 아예 없다고 당황할 필요는 없습니다. 간소화 서비스에 &ldquo;자료 없음&rdquo;으로 뜬 항목은 의료기관이 국세청에 자료 제공을 동의하지 않았거나 이름·주민번호가 다르게 등록된 경우가 많습니다. 이때는 해당 병원·약국에서 직접 영수증을 발급받아 첨부하면 됩니다. 또 회사가 정한 제출 기한은 보통 1~2월 사이이고, 회사는 3월 10일까지 근로자 자료를 모아 국세청에 제출하므로, 누락을 발견했더라도 그 전이면 수정 제출이 가능합니다.
          </p>
        </section>

        {/* 5. 실전 체크리스트 */}
        <section className="rounded-2xl border border-amber-200 bg-amber-50/60 p-5 sm:p-6 dark:border-amber-900/50 dark:bg-amber-950/20 space-y-3">
          <h2 className="text-base sm:text-lg font-bold text-amber-900 dark:text-amber-200">
            5. 환급액을 늘리는 실전 순서 5단계
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            첫째, 회사에서 받은 <strong>원천징수영수증</strong>으로 총급여와 기납부세액을 먼저 확인하세요. 모든 공제 기준이 총급여에서 출발하기 때문입니다. 둘째, 홈택스 간소화 자료를 내려받아 카드·의료비·교육비·월세 합계가 내가 기억하는 지출과 맞는지 대조합니다. 셋째, 안경·렌즈 영수증, 기부금 영수증, 누락된 현금영수증을 직접 추가합니다. 넷째, 아직 연금저축·IRP 납입 여력이 있다면 올해 12월 31일 전에 한도까지 채워 두고, 월세·의료비는 소득이 낮은 가족에게 몰아 줄 수 있는지 검토합니다. 마지막으로 회사 제출 기한을 넘기지 마세요. 한 번 제출한 자료도 기한 전에는 수정할 수 있으니, 모르는 항목은 국세청 상담실(126)이나 홈택스 안내를 확인하는 것이 가장 정확합니다.
          </p>
        </section>
      </article>

      <AdBanner />
      <ToolGuideArticle toolId="year-end-tax-guide" />
    </div>
  );
};
