import { AdBanner } from '../components/common/AdBanner';
import { ToolGuideArticle } from '../components/common/ToolGuideArticle';
import { KnowledgeBreadcrumb } from '../components/common/KnowledgeBreadcrumb';

export const BatteryCareGuidePage = () => {
  return (
    <div className="space-y-8">
      <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-8">
        <div>
          <KnowledgeBreadcrumb subCategory="디지털 상식" title="배터리 수명 오래 쓰는 충전 & 발열 관리" />
          <header className="border-b border-slate-100 pb-5 dark:border-slate-800">
            <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              BATTERY CARE &amp; CHARGING BASICS • 읽는 시간 약 4분
            </span>
            <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              스마트폰·노트북 배터리 수명 오래 쓰는 충전 &amp; 발열 관리
            </h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              새 스마트폰이나 노트북을 사면 “완전히 0%까지 다 쓴 다음에 100%까지 꽉 채워야 배터리 수명이 길어진다”는 조언을 한 번쯤 들어보셨을 겁니다. 하지만 이 이야기는 20년 전 니켈-카드뮴 배터리 시절의 이야기입니다. 지금 우리가 쓰는 모든 기기에 들어가는 리튬이온 배터리는 오히려 완전 방전과 100% 만충 상태를 가장 싫어합니다. 배터리를 2~3년 뒤에도 짱짱하게 유지하는 과학적인 관리법을 알아봅니다.
            </p>
          </header>
        </div>

        {/* 섹션 1: 20~80% 유지의 원리 */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            1. 0% 방전과 100% 방치를 피하고 ‘20~80%’를 유지해야 하는 이유
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            리튬이온 배터리는 내부에서 리튬 이온이 양극과 음극을 오가며 전기를 저장하고 내보냅니다. 배터리가 0%에 가까워져 전원이 꺼질 때까지 방전되거나, 반대로 100% 꽉 찬 상태에서 계속 충전기에 꽂혀 높은 전압을 버텨야 할 때 배터리 내부의 화학적 스트레스가 극대화됩니다. 마치 고무줄을 아예 느슨하게 풀었다가 끊어질 듯 끝까지 팽팽하게 당겨둔 채 방치하면 탄력이 금방 죽는 것과 같은 원리입니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            그렇다고 매번 배터리 잔량을 20~80% 사이로 맞추려고 충전기를 뺐다 꽂았다 신경 쓰며 살 필요는 없습니다. 요즘 출시되는 아이폰, 갤럭시, 맥북, 윈도우 노트북에는 대부분 <strong>‘최적화된 배터리 충전’</strong>이나 <strong>‘충전 상한 제한(80~85%)’</strong> 기능이 기본으로 들어 있습니다. 집이나 사무실에서 충전기를 계속 꽂아두고 쓰는 편이라면 이 기능을 켜두세요. 기기가 알아서 80%까지만 충전하고 전력을 차단해 배터리 노화 속도를 눈에 띄게 늦춰줍니다.
          </p>
        </section>

        {/* 섹션 2: 진짜 적은 발열 */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            2. 배터리 수명을 가장 빠르게 깎아 먹는 주범: ‘충전 중 고온 발열’
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            사실 충전 횟수나 퍼센트보다 배터리 수명에 훨씬 치명적인 것은 <strong>‘높은 온도’</strong>입니다. 리튬이온 배터리는 섭씨 35~40도를 넘어가는 고온 환경에 오래 노출되면 내부 전해질이 손상되면서 영구적인 최대 용량이 급격히 줄어듭니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            일상에서 가장 흔히 저지르는 실수는 두 가지입니다. 첫째, <strong>고속 충전기를 꽂은 채로 고사양 모바일 게임이나 영상 편집을 하는 것</strong>입니다. 충전으로 발생하는 열에 프로세서 발열까지 더해져 기기 온도가 순식간에 치솟습니다. 둘째, 두꺼운 가죽·실리콘 케이스를 낀 채 <strong>이불 위나 여름철 자동차 대시보드</strong>에서 무선 충전을 하는 행동입니다. 무선 충전은 유선 충전보다 에너지 효율이 낮아 열이 더 많이 발생하는데, 열이 빠져나가지 못하면 배터리가 그대로 데미지를 입습니다. 충전 중 스마트폰이 유독 뜨겁게 느껴진다면 케이스를 잠깐 벗겨두거나 사용을 멈추고 식혀주는 것이 좋습니다.
          </p>
        </section>

        {/* 섹션 3: 장기 보관 & 충전기 상식 */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            3. 서랍 속 예비 기기 보관법과 고출력 충전기 오해
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            쓰지 않는 태블릿이나 서브폰을 서랍에 오래 보관할 때는 배터리를 다 쓴 0% 상태로 넣어두면 안 됩니다. 리튬이온 배터리는 전원을 꺼두어도 아주 조금씩 자연 방전이 일어나는데, 0% 상태에서 몇 달간 방치되어 ‘심방전’ 상태에 빠지면 배터리가 부풀어 오르거나(스웰링 현상) 아예 충전이 불가능한 먹통이 될 수 있습니다. 장기 보관할 기기는 반드시 <strong>50% 내외로 충전한 뒤 전원을 완전히 꺼서</strong> 서늘한 곳에 두어야 합니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            한편, “노트북용 65W나 100W 초고속 충전기를 스마트폰에 꽂으면 과전압으로 배터리가 고장 나지 않을까?” 걱정하는 분들도 많습니다. 결론부터 말씀드리면 정식 <strong>USB-PD 규격</strong>을 지원하는 충전기라면 전혀 걱정하지 않으셔도 됩니다. 충전기와 기기가 연결되는 순간 서로 대화를 주고받아 기기가 감당할 수 있는 최대 전력(예: 20W 또는 25W)만 끌어다 쓰도록 설계되어 있기 때문입니다. 다만 출처를 알 수 없는 초저가 비인증 충전기나 피복이 벗겨진 케이블은 전압이 불안정해 기기 메인보드에 손상을 줄 수 있으므로 반드시 KC 인증을 받은 정품 또는 공인 브랜드 제품을 사용하시기 바랍니다.
          </p>
        </section>

        {/* 섹션 4: 마무리 */}
        <section className="rounded-2xl border border-indigo-200 bg-indigo-50/60 p-5 dark:border-indigo-900/50 dark:bg-indigo-950/20 space-y-2">
          <h2 className="text-base font-bold text-indigo-900 dark:text-indigo-200">
            🔋 한 줄 요약: 배터리 관리는 ‘온도’와 ‘80% 제한’만 기억하세요
          </h2>
          <p className="text-sm text-slate-700 dark:text-slate-300 leading-7">
            매번 배터리 잔량에 스트레스받기보다는 기기 설정에서 <strong>‘80~85% 충전 제한’</strong> 옵션을 켜두고, <strong>충전하면서 뜨거운 상태로 방치하지 않는 것</strong>만 지켜도 배터리 교체 주기를 1년 이상 넉넉하게 늘릴 수 있습니다.
          </p>
        </section>
      </article>

      <AdBanner />
      <ToolGuideArticle toolId="battery-care-guide" />
    </div>
  );
};
