import { AdBanner } from '../components/common/AdBanner';
import { ToolGuideArticle } from '../components/common/ToolGuideArticle';
import { KnowledgeBreadcrumb } from '../components/common/KnowledgeBreadcrumb';

const PROOF_TABLE = [
  {
    name: '세금계산서 (전자)',
    target: '일반과세자(법인·개인)',
    vat: '공제 가능 (10%)',
    note: '공급가액+부가세 구분 표기, 다음 달 10일까지 발급 필수',
  },
  {
    name: '계산서',
    target: '면세사업자(병원·학원·도서)',
    vat: '부가세 없음 (면세)',
    note: '세금계산서가 아닌 "계산서"로 발급',
  },
  {
    name: '신용카드 · 현금영수증',
    target: '카드 가맹 사업자',
    vat: '일반과세자 거래 시 공제',
    note: '현금영수증은 반드시 "지출증빙용(사업자번호)"으로 발급',
  },
  {
    name: '원천징수 (3.3% / 8.8%)',
    target: '미등록 개인 프리랜서·강사',
    vat: '부가세 없음',
    note: '지급 다음 달 10일까지 원천세 신고 및 간이지급명세서 제출',
  },
];

export const AccountingProofGuidePage = () => {
  return (
    <div className="space-y-8">
      <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-8">
        <div>
          <KnowledgeBreadcrumb subCategory="기초 실무" title="세금계산서·현금영수증·3.3% 지출증빙" />
          <header className="border-b border-slate-100 pb-5 dark:border-slate-800">
            <span className="text-xs font-semibold text-amber-600 dark:text-amber-400">
              ACCOUNTING &amp; TAX PROOF GUIDE • 읽는 시간 약 5분
            </span>
            <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              세금계산서·현금영수증·3.3% 지출증빙 정리
            </h1>
            <p className="mt-2 text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
              회사에서 물품을 구매하거나 외주 용역을 맡기고 비용을 정산할 때, 회계팀으로부터 "적격증빙이 빠졌다"는 피드백을 받아본 경험이 한 번쯤 있을 것입니다. 돈을 실제로 지출했더라도 세법이 인정하는 공식 서류를 갖추지 못하면 회사는 부가가치세 매입세액 공제를 받지 못할 뿐만 아니라, 비용으로 인정받더라도 2%의 증빙불비 가산세를 물어야 합니다. 거래 상대방의 유형과 결제 금액에 따라 어떤 증빙을 챙겨야 하는지 실무 기준을 알기 쉽게 풀어보았습니다.
            </p>
          </header>
        </div>

        {/* 1. 적격증빙의 개념과 3만원 기준 */}
        <section className="space-y-3.5">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            1. 왜 단순 계좌이체 내역으로는 비용 처리가 안 될까?
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            세법상 '적격증빙(법정지출증빙)'이란 국세청이 거래 내역을 투명하게 추적할 수 있는 공식 증빙을 말하며, 크게 세금계산서, 계산서, 신용카드 매출전표, 그리고 현금영수증(지출증빙용) 네 가지를 뜻합니다. 사업자가 3만 원을 초과하는 재화나 용역을 공급받고 대금을 지급할 때는 반드시 이 네 가지 중 하나를 수취해야 합니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            간혹 거래처에 계좌이체로 송금한 뒤 이체확인증과 견적서만 보관하면 된다고 생각하기 쉽지만, 이체확인증은 돈이 오갔다는 사실만 보여줄 뿐 부가세가 포함된 정상 과세 거래인지, 상대방이 매출 신고를 했는지 국세청이 확인할 수 없습니다. 만약 일반과세자와의 3만 원 초과 거래에서 적격증빙 없이 간이영수증이나 이체 내역만 남기면 부가세 10% 공제를 못 받는 것은 물론, 법인세·종합소득세 신고 시 미수취 금액의 2%에 해당하는 가산세가 부과됩니다. 반면 건당 3만 원 이하의 소액 지출(접대비·경조사비 등은 별도 한도 적용)은 예외적으로 간이영수증이나 거래명세서+이체확인증으로도 비용 인정이 가능하지만, 3만 원을 넘지 않으려고 한 건의 결제를 의도적으로 쪼개서 결제하면 합산 금액을 1건으로 보아 가산세 대상이 될 수 있으므로 가급적 법인카드나 사업자카드로 결제하는 편이 가장 안전합니다.
          </p>
        </section>

        {/* 2. 거래 상대별 증빙 선택 */}
        <section className="space-y-3.5">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            2. 일반·면세·프리랜서, 거래 상대에 따라 달라지는 증빙 서류
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            실무에서 가장 헷갈리는 부분은 상대방이 일반과세자인지, 면세사업자인지, 아니면 사업자등록이 없는 개인 프리랜서인지에 따라 요구해야 할 서류가 완전히 달라진다는 점입니다. 먼저 일반과세자(법인 및 일반 개인사업자)와 거래할 때는 공급가액에 부가가치세 10%가 별도로 붙으므로 전자세금계산서를 발급받거나 카드·지출증빙용 현금영수증으로 결제해야 매입세액 10%를 돌려받을 수 있습니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            반면 도서 구입, 학원 교육비, 병원 진료비, 농수산물 등 부가가치세가 면제되는 면세사업자와 거래할 때는 '세금계산서'가 아니라 부가세가 없는 '계산서'를 발급받아야 합니다. 면세사업자는 애초에 세금계산서를 발행할 권한이 없으므로 부가세를 따로 청구하지 않는 것이 정상입니다. 한편, 디자인이나 번역, 강의 등을 사업자등록증이 없는 개인 프리랜서에게 맡긴 경우에는 세금계산서 자체가 불가능합니다. 이때는 회사가 용역비를 지급할 때 소득세와 지방소득세를 합친 3.3%(사업소득) 또는 8.8%(기타소득)를 미리 떼고(원천징수) 차액만 송금한 뒤, 다음 달 10일까지 홈택스에 원천세를 신고·납부하고 간이지급명세서를 제출해야 정식 인건비로 비용 처리를 받을 수 있습니다.
          </p>

          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700 pt-1">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                <tr>
                  <th className="px-4 py-3 font-bold">증빙 종류</th>
                  <th className="px-4 py-3 font-bold">발급 대상</th>
                  <th className="px-4 py-3 font-bold">부가세 공제</th>
                  <th className="px-4 py-3 font-bold">실무 핵심 포인트</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                {PROOF_TABLE.map((row) => (
                  <tr key={row.name} className="bg-white dark:bg-slate-900">
                    <td className="px-4 py-3 font-bold text-slate-900 dark:text-white whitespace-nowrap">
                      {row.name}
                    </td>
                    <td className="px-4 py-3 text-slate-600 dark:text-slate-300 whitespace-nowrap">
                      {row.target}
                    </td>
                    <td className="px-4 py-3 font-semibold text-indigo-600 dark:text-indigo-400 whitespace-nowrap">
                      {row.vat}
                    </td>
                    <td className="px-4 py-3 text-slate-600 dark:text-slate-300">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 3. 실무에서 자주 터지는 실수 */}
        <section className="space-y-3.5">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            3. 현장에서 자주 겪는 세무 실수와 예방 체크포인트
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            실무자들이 가장 자주 저지르는 첫 번째 실수는 현금영수증을 받을 때 무심코 개인 휴대폰 번호로 '소득공제용'을 발급받는 것입니다. 회사 경비로 지출한 건은 반드시 회사의 사업자등록번호로 '지출증빙용' 현금영수증을 발급받아야 부가세 공제와 비용 처리가 가능합니다. 만약 실수로 개인 소득공제용으로 받았다면 홈택스의 '현금영수증 용도변경' 메뉴에서 사업자 지출증빙용으로 전환할 수 있지만, 번거로운 절차를 피하려면 결제 시점부터 사업자번호를 제시하는 습관을 들이는 것이 좋습니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            두 번째로 주의할 점은 전자세금계산서의 발급 기한입니다. 세금계산서는 원칙적으로 거래가 발생한 달의 다음 달 10일까지 발급·전송되어야 합니다. 예를 들어 12월 20일에 완료된 용역이라면 늦어도 다음 해 1월 10일까지는 세금계산서가 발행되어야 합니다. 이 기한을 하루라도 넘기면 공급자는 지연발급 가산세(1%)를, 공급받는 회사 역시 지연수취 가산세(0.5%)를 부담하게 됩니다. 또한 간이과세자 중 세금계산서 발급이 불가능한 영세 사업자(직전 연도 공급대가 4,800만 원 미만 등)에게 세금계산서를 요구해 실랑이를 벌이는 경우도 있는데, 계약 전 홈택스 '사업자등록상태 조회'에서 상대방의 과세유형을 미리 확인해 두면 이런 혼선을 원천 차단할 수 있습니다.
          </p>
        </section>

        {/* 4. 마무리 */}
        <section className="rounded-2xl border border-amber-200 bg-amber-50/60 p-5 dark:border-amber-900/50 dark:bg-amber-950/20 space-y-2">
          <h2 className="text-base font-bold text-amber-900 dark:text-amber-200">
            4. 지출 전 "어떤 증빙이 나오나요?" 한마디가 회사를 지킵니다
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            지출증빙 관리는 월말에 영수증을 모아 한꺼번에 처리하려 하면 이미 연락이 닿지 않거나 발급 기한을 놓쳐 난처해지기 쉽습니다. 새로운 거래처나 프리랜서와 일을 시작할 때 견적 단계에서부터 상대방의 사업자 유형과 증빙 발행 방식(세금계산서, 카드, 3.3% 원천징수)을 먼저 합의해 두세요. 작은 확인 한 번이 회사의 불필요한 세금 지출을 막고, 정산 담당자의 신뢰도를 높여 줍니다.
          </p>
        </section>
      </article>

      <AdBanner />
      <ToolGuideArticle toolId="accounting-proof-guide" />
    </div>
  );
};
