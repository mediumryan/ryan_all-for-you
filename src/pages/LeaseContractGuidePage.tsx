import { AdBanner } from '../components/common/AdBanner';
import { ToolGuideArticle } from '../components/common/ToolGuideArticle';
import { KnowledgeBreadcrumb } from '../components/common/KnowledgeBreadcrumb';

const SAFETY_STEPS = [
  '계약 당일 오전에 대법원 인터넷등기소에서 등기부등본을 직접 새로 발급해 권리 변동이 없는지 재확인하기',
  '임대인의 국세·지방세 완납증명서 확인하기 (세금 체납이 있으면 경매 시 국가 세금이 세입자 보증금보다 먼저 배당될 수 있음)',
  '계약서 특약사항에 “잔금일 익일까지 새로운 근저당권 등 권리 설정 금지 및 위반 시 계약 해제·위약금 배상” 명시하기',
  '잔금을 치른 당일 바로 주민센터 또는 정부24에서 전입신고를 마치고 확정일자를 받아 대항력·우선변제권 확보하기',
  '전세보증금반환보증(HUG·HF·SGI) 가입이 가능한 물건인지 계약서 도장 찍기 전에 미리 확인하기',
];

export const LeaseContractGuidePage = () => {
  return (
    <div className="space-y-8">
      <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-8">
        <div>
          <KnowledgeBreadcrumb subCategory="경제 / 주식" title="전·월세 계약 & 등기부등본 보는 법" />
          <header className="border-b border-slate-100 pb-5 dark:border-slate-800">
            <span className="text-xs font-semibold text-rose-600 dark:text-rose-400">
              REAL ESTATE &amp; LEASE SAFETY • 읽는 시간 약 6분
            </span>
            <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              전·월세 계약 전 등기부등본 보는 법 &amp; 전세사기 예방법
            </h1>
            <p className="mt-3 text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 leading-7">
              사회초년생이 첫 자취방을 구하거나 신혼집 전세 계약을 앞두고 가장 긴장되는 순간은 역시 수천만 원에서 수억 원에 달하는 보증금을 송금할 때입니다. 공인중개사가 “이 집은 깨끗하고 아무 문제 없다”고 말하더라도, 내 전 재산이나 다름없는 보증금을 지키려면 계약서 도장을 찍기 전 스스로 권리관계를 확인하는 눈을 길러야 합니다. 대법원 인터넷등기소에서 700원~1,000원이면 누구나 즉시 열람할 수 있는 등기부등본의 핵심 3구역과 실전 예방 수칙을 꼼꼼히 짚어드리겠습니다.
            </p>
          </header>
        </div>

        {/* 1. 표제부·갑구·을구 */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            1. 등기부등본 3구역(표제부·갑구·을구), 이것만은 반드시 확인하세요
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            등기부등본은 크게 <strong>표제부, 갑구, 을구</strong> 세 부분으로 나뉩니다. 가장 위에 나오는 <strong>표제부</strong>는 집의 주민등록증과 같은 곳으로, 주소와 동·호수, 면적, 그리고 건물의 용도가 적혀 있습니다. 여기서 반드시 봐야 할 것은 ‘용도’입니다. 겉보기엔 멀쩡한 원룸이나 오피스텔인데 표제부 용도가 ‘근린생활시설’로 되어 있거나 ‘위반건축물’ 딱지가 붙어 있다면 불법 개조된 방일 가능성이 높습니다. 이런 집은 은행 전세자금대출과 전세보증보험 가입이 거절되므로 피해야 합니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            두 번째 <strong>갑구</strong>에는 ‘진짜 집주인이 누구인지’와 소유권에 걸린 분쟁이 적혀 있습니다. 계약서에 나와 있는 임대인의 이름·주민등록번호가 갑구의 최종 소유자와 일치하는지 신분증과 대조해야 합니다. 만약 갑구에 <strong>압류, 가압류, 경매개시결정, 가처분, 신탁등기</strong> 같은 단어가 적혀 있다면 이미 집주인의 재정 상태가 위태롭거나 실제 처분 권한이 신탁회사에 넘어간 상태일 수 있으므로 아무리 보증금이 싸도 계약을 멈추는 것이 안전합니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            마지막 <strong>을구</strong>는 집을 담보로 잡힌 빚, 즉 <strong>근저당권</strong>이 얼마나 있는지 보여주는 구역입니다. 은행은 실제 빌려준 원금보다 약 20% 높게 ‘채권최고액’을 설정하므로, 채권최고액을 1.2로 나누면 대략적인 대출 원금을 추정할 수 있습니다. 여기서 중요한 계산식이 하나 나옵니다. <strong>‘선순위 근저당(채권최고액) + 다른 세입자들의 보증금 합계 + 내 보증금’</strong>을 모두 더한 금액이 집의 실제 매매 시세의 <strong>70~80%를 넘어간다면</strong>, 집이 경매로 넘어갔을 때 보증금을 다 돌려받지 못하는 ‘깡통전세’ 위험이 매우 크다고 판단해야 합니다.
          </p>
        </section>

        {/* 2. 대항력과 확정일자 시차 */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            2. 전입신고와 확정일자, 왜 반드시 ‘잔금일 당일’에 해야 할까?
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            임대차보호법에서 세입자를 지켜주는 가장 강력한 무기는 <strong>대항력(실제 이사 + 전입신고)</strong>과 <strong>우선변제권(대항력 + 확정일자)</strong>입니다. 그런데 여기에는 법적으로 아주 치명적인 시차가 존재합니다. 세입자가 오늘 주민센터에서 전입신고를 마쳐도 대항력의 효력은 신고한 날이 아니라 <strong>‘다음 날 0시’</strong>부터 발생합니다. 반면 집주인이 은행에서 대출을 받아 근저당권을 설정하면 등기소 접수 <strong>‘당일 낮’</strong>부터 즉시 효력이 생깁니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            악의적인 집주인이 이 시차를 노려 세입자가 잔금을 치르고 전입신고를 하는 바로 그날 오후에 몰래 은행 대출을 실행하면, 은행 근저당권이 세입자의 보증금보다 선순위가 되어버리는 사고가 발생합니다. 이를 막기 위해 잔금 당일 오전에 등기부등본을 한 번 더 떼어보고, 잔금을 송금하자마자 즉시 전입신고와 확정일자를 마쳐야 하며, 계약서 특약사항에 <strong>“잔금일 다음 날까지 새로운 근저당권을 설정하지 않으며, 위반 시 계약을 해제하고 배상한다”</strong>는 문구를 꼭 넣어두어야 합니다.
          </p>
        </section>

        {/* 3. 실전 체크리스트 */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            3. 계약 전·중·후 반드시 챙겨야 할 5가지 안전 수칙
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            최근에는 임대인의 세금 체납 때문에 경매에서 보증금을 잃는 사례도 적지 않습니다. 특히 다가구주택(원룸 건물)처럼 한 건물에 여러 세입자가 함께 사는 곳은 내 호수 외에 다른 호수 세입자들의 보증금 합계까지 확인해야 정확한 안전도를 계산할 수 있습니다. 아래 다섯 가지 체크리스트를 계약 전 휴대폰에 저장해 두고 하나씩 지워나가며 확인해 보세요.
          </p>
          <ul className="space-y-2.5">
            {SAFETY_STEPS.map((step, idx) => (
              <li
                key={step}
                className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 text-xs sm:text-sm text-slate-700 dark:border-slate-700 dark:bg-slate-800/40 dark:text-slate-300 leading-relaxed"
              >
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-[11px] font-bold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                  {idx + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ul>
        </section>
      </article>

      <AdBanner />
      <ToolGuideArticle toolId="lease-contract-guide" />
    </div>
  );
};
