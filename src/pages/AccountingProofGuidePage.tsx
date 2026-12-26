import { AdBanner } from '../components/common/AdBanner';
import { ToolGuideArticle } from '../components/common/ToolGuideArticle';
import { KnowledgeBreadcrumb } from '../components/common/KnowledgeBreadcrumb';

const PROOF_CASES = [
  {
    target: '🏢 일반 사업자 (3만원 초과 거래)',
    badge: '세금계산서 · 카드 · 지출증빙 현금영수증',
    badgeClass: 'bg-indigo-600',
    reason:
      '상대방이 일반과세자이고 3만원을 초과하는 거래라면 세법상 적격증빙(세금계산서, 법인/사업자 카드, 지출증빙용 현금영수증)을 받아야 부가가치세 매입세액 공제 및 비용 인정을 온전히 받을 수 있습니다.',
    caution: '단순 계좌이체 내역이나 간이영수증만 보관하면 증빙불비 가산세(2%) 대상이 될 수 있습니다.',
  },
  {
    target: '📚 면세 사업자 (학원 · 도서 · 병원 등)',
    badge: '계산서(면세) · 카드 · 지출증빙 현금영수증',
    badgeClass: 'bg-emerald-600',
    reason:
      '농수산물·도서·의료·교육 등 면세사업자와의 거래에서는 부가세 10%가 붙지 않는 "계산서"를 발급받거나 카드로 결제해야 합니다.',
    caution: '면세사업자는 세금계산서를 발행할 수 없으므로 부가세를 별도로 요구하지 않는 것이 정상입니다.',
  },
  {
    target: '👤 개인 프리랜서 · 외주 인건비',
    badge: '원천징수영수증 (3.3% 또는 8.8%)',
    badgeClass: 'bg-amber-600',
    reason:
      '사업자등록이 없는 개인 프리랜서·강사에게 용역비를 지급할 때는 세금계산서 대신 3.3%(사업소득) 또는 8.8%(기타소득)를 떼고 지급한 뒤, 다음 달 10일까지 원천세를 신고·납부해야 합니다.',
    caution: '간이지급명세서·지급명세서를 기한 내 홈택스에 제출해야 회사 인건비 비용 처리가 정상 인정됩니다.',
  },
  {
    target: '🧾 건당 3만원 이하 소액 지출',
    badge: '간이영수증 + 이체확인증 (카드 우선 권장)',
    badgeClass: 'bg-slate-700',
    reason:
      '건당 3만원 이하(접대비·경조사비 등은 별도 한도 적용)의 소액 거래는 예외적으로 간이영수증이나 거래명세서+이체확인증으로도 비용 처리가 인정됩니다.',
    caution: '3만원을 넘기지 않으려고 거래를 쪼개서 결제하면 1건 거래로 보아 가산세가 부과될 수 있으므로 웬만하면 카드 결제를 권장합니다.',
  },
];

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
              ACCOUNTING &amp; TAX PROOF GUIDE • 읽는 시간 약 4분
            </span>
            <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              세금계산서·현금영수증·3.3% 지출증빙 정리
            </h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              회사에서 비용을 지출하고 정산할 때 거래 상대와 금액에 따라 어떤 서류를 받아야 세무상 불이익(증빙불비 가산세) 없이 비용 인정과 부가세 공제를 받을 수 있는지 핵심 기준을 정리했습니다.
            </p>
          </header>
        </div>

        {/* 1. 거래 상황별 적격증빙 기준 */}
        <section className="space-y-4">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            1. 거래 상대·금액별 챙겨야 할 증빙 서류
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {PROOF_CASES.map((item) => (
              <div
                key={item.target}
                className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-800/40 space-y-3"
              >
                <div className="space-y-1.5">
                  <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                    {item.target}
                  </h3>
                  <span
                    className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-bold text-white ${item.badgeClass}`}
                  >
                    {item.badge}
                  </span>
                </div>
                <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">{item.reason}</p>
                <p className="rounded-xl bg-rose-50/80 dark:bg-rose-950/30 p-3 text-xs font-medium text-rose-700 dark:text-rose-300 leading-relaxed">
                  ⚠️ 주의: {item.caution}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 2. 4대 적격증빙 요약표 */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            2. 4대 지출증빙 한눈에 비교하기
          </h2>
          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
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

        {/* 3. 실무 체크리스트 */}
        <section className="rounded-2xl border border-amber-200 bg-amber-50/60 p-5 dark:border-amber-900/50 dark:bg-amber-950/20 space-y-2">
          <h2 className="text-sm font-bold text-amber-900 dark:text-amber-200">
            📌 신입·경리 실무자 필수 체크리스트
          </h2>
          <ul className="list-disc list-inside space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            <li>
              <strong>세금계산서 발급 기한:</strong> 원칙적으로 거래일이 속한 달의 <strong>다음 달 10일</strong>까지 발급해야 지연·미발급 가산세가 붙지 않습니다.
            </li>
            <li>
              <strong>현금영수증 용도 구분:</strong> 개인 소득공제용이 아니라 반드시 <strong>지출증빙용(사업자등록번호)</strong>으로 받아야 회사 비용으로 인정됩니다.
            </li>
            <li>
              <strong>계약 전 사업자 여부 확인:</strong> 거래처가 일반과세자인지, 간이과세자인지, 면세사업자인지는 홈택스 사업자상태 조회로 10초 만에 확인할 수 있습니다.
            </li>
          </ul>
        </section>
      </article>

      <AdBanner />
      <ToolGuideArticle toolId="accounting-proof-guide" />
    </div>
  );
};
