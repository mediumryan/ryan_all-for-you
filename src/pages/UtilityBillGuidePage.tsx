import { AdBanner } from '../components/common/AdBanner';
import { ToolGuideArticle } from '../components/common/ToolGuideArticle';
import { KnowledgeBreadcrumb } from '../components/common/KnowledgeBreadcrumb';

export const UtilityBillGuidePage = () => {
  return (
    <div className="space-y-8">
      <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-8">
        <div>
          <KnowledgeBreadcrumb subCategory="생활 상식" title="자취방·원룸 공과금 고지서 읽는 법" />
          <header className="border-b border-slate-100 pb-5 dark:border-slate-800">
            <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
              UTILITY BILL &amp; SAVING TIPS • 읽는 시간 약 5분
            </span>
            <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              자취방·원룸 공과금 고지서 읽는 법 &amp; 절약 팁
            </h1>
            <p className="mt-2 text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed">
              자취를 시작하면 월세만큼이나 부담스럽게 다가오는 것이 매달 날아오는 전기·가스·수도 공과금입니다. 특히 한여름이나 한겨울에 평소보다 몇 배나 높은 고지서를 받고 나면 ‘도대체 어디서 이렇게 많이 나온 걸까’ 당황하기 쉽습니다. 공과금의 기본 구조와 흔히 잘못 알고 있는 절약 상식, 그리고 이사 날 꼭 챙겨야 할 정산 절차까지 차근차근 알아보겠습니다.
            </p>
          </header>
        </div>

        {/* 1. 전기요금 */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            1. 전기요금 누진제 3단계, ‘껐다 켰다’가 오히려 독이 되는 이유
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            주택용 전기요금은 사용량(kWh)이 일정 구간을 넘어설 때마다 기본요금과 전력량 단가가 계단처럼 뛰어오르는 <strong>3단계 누진제</strong> 구조입니다. 1단계에서 2단계, 3단계로 올라갈수록 같은 1kWh를 쓰더라도 내야 하는 돈이 훨씬 비싸집니다. 여름철(7~8월)에는 냉방 부담을 덜어주기 위해 누진 구간을 일시적으로 넓혀 주지만, 겨울철에는 완화 제도가 적용되지 않습니다. 이 때문에 겨울에 2,000W짜리 전기난로나 온풍기를 하루 6시간씩만 틀어도 한 달에 360kWh 이상을 추가로 쓰게 되어 순식간에 누진 3단계 요금 폭탄을 맞기 쉽습니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            에어컨 전기세를 아낀다고 방이 시원해지면 껐다가 더워지면 다시 켜는 행동을 반복하는 분들도 많습니다. 하지만 최근 출시되는 <strong>인버터형 에어컨</strong>은 처음 가동해서 설정 온도까지 낮출 때 전력을 가장 많이 소모하고, 온도가 맞춰진 뒤에는 최소 전력으로 유지 운전을 합니다. 따라서 1~2시간 이내의 짧은 외출이라면 끄지 말고 25~26℃ 적정 온도로 켜두는 편이 오히려 전기요금을 줄이는 데 유리합니다. 또한 셋톱박스, 전자레인지, 데스크톱 PC처럼 꽂아만 두어도 전기를 먹는 대기전력 기기는 개별 스위치 멀티탭을 이용해 외출 시 한 번에 차단하면 소소하지만 확실한 절감 효과를 볼 수 있습니다.
          </p>
        </section>

        {/* 2. 도시가스 */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            2. 도시가스 고지서 읽는 법과 외출 시 보일러의 진실
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            도시가스 고지서는 계량기에 표시된 검은색 정수 부분(m³)의 한 달간 증가량에 지역별 열량 계수와 단가를 곱해 산정됩니다. 만약 고지서에 ‘추정 검침’이라고 적혀 있다면 검침원이 방문했을 때 집이 비어 있어 과거 평균치로 계산했다는 뜻이므로, 다음 달 실제 검침 시 차액이 정산되거나 가스 앱을 통해 직접 계량기 숫자를 입력해 바로잡을 수 있습니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            난방비를 아끼려다 가장 많이 하는 실수는 출근할 때 <strong>보일러 전원을 아예 꺼두는 것</strong>입니다. 한겨울에 보일러를 완전히 끄면 배관 속 물이 차갑게 식어버리고, 퇴근 후 다시 실내 온도를 올릴 때 식은 물을 데우기 위해 보일러가 최대 출력으로 돌아가면서 가스를 훨씬 많이 소모합니다. 하루 이내의 외출이라면 끄지 말고 현재 설정 온도보다 2~3℃만 낮춰 두거나, 2박 3일 이상 집을 비울 때만 외출 모드로 전환하는 것이 좋습니다. 특히 단열이 약한 원룸이나 오래된 빌라는 창문 틈새에 문풍지와 단열 에어캡(뽁뽁이)을 붙이고 두꺼운 커튼만 쳐도 실내 열 손실을 크게 줄일 수 있습니다.
          </p>
        </section>

        {/* 3. 수도요금 */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            3. 수도요금 속 숨은 항목과 갑작스러운 요금 급증의 범인
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            수도 고지서를 보면 순수하게 내가 쓴 물값인 ‘상수도 요금’만 나오는 것이 아니라, 사용한 물을 하수처리장으로 보내는 비용인 <strong>‘하수도 요금’</strong>과 수질 개선을 위한 <strong>‘물이용부담금’</strong>이 함께 합산되어 청구됩니다. 원룸이나 다세대 주택은 건물 전체가 하나의 계량기를 쓰면서 세대 수로 나누어 관리비에 포함시키는 곳도 많지만, 개별 계량기가 있는 집이라면 평소 사용량 변화를 눈여겨볼 필요가 있습니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            만약 평소와 똑같이 생활했는데 어느 날 갑자기 수도요금이 2배 이상 나왔다면 가장 먼저 <strong>화장실 변기 물탱크</strong>를 의심해 보아야 합니다. 물탱크 내부의 고무 패킹이나 부속이 낡으면 눈에 잘 띄지 않을 정도로 미세하게 물이 변기 안쪽으로 계속 새어 나갑니다. 물탱크 뚜껑을 열어 물이 멈추지 않고 졸졸 흐르는 소리가 난다면 집주인이나 관리실에 연락해 부속 교체를 요청해야 불필요한 요금 누수를 막을 수 있습니다.
          </p>
        </section>

        {/* 4. 이사 당일 정산 */}
        <section className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-5 dark:border-emerald-900/50 dark:bg-emerald-950/20 space-y-3">
          <h2 className="text-base font-bold text-emerald-900 dark:text-emerald-200">
            📦 이사 가는 날 공과금 중도 정산, 이 3단계만 기억하세요
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            이사 당일 정신없이 짐을 빼다 보면 공과금 정산을 놓쳐 다음 세입자 요금까지 물게 되는 경우가 종종 발생합니다. 퇴실하는 날에는 반드시 <strong>첫째, 전기·가스·수도 계량기 숫자를 사진으로 찍어 두고</strong>(특히 날짜가 보이게), <strong>둘째, 한전(국번 없이 123)·지역 도시가스 고객센터·수도사업소에 전화해 현재 계량기 지침을 불러주고 당일분까지 즉시 정산(가상계좌 납부)</strong>해야 합니다. 마지막으로 <strong>셋째, 기존 집에 걸어 두었던 공과금 자동이체를 반드시 해지</strong>해야 이중 출금이나 타인 요금 대납을 막을 수 있습니다.
          </p>
        </section>
      </article>

      <AdBanner />
      <ToolGuideArticle toolId="utility-bill-guide" />
    </div>
  );
};
