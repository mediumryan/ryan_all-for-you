import { useState } from 'react';
import { AdBanner } from '../components/common/AdBanner';
import { ToolGuideArticle } from '../components/common/ToolGuideArticle';
import { KnowledgeBreadcrumb } from '../components/common/KnowledgeBreadcrumb';

type PayTarget = 'generalCorp' | 'taxExemptBiz' | 'freelancer' | 'smallUnder30k';

interface ProofRecommendation {
  primary: string;
  badgeColor: string;
  reason: string;
  caution: string;
}

const RECOMMENDATIONS: Record<PayTarget, ProofRecommendation> = {
  generalCorp: {
    primary: '전자세금계산서 또는 법인/사업자 카드, 지출증빙용 현금영수증',
    badgeColor: 'bg-indigo-600',
    reason: '상대방이 일반과세자이고 3만원을 초과하는 거래라면 세법상 적격증빙을 받아야 부가가치세 매입세액 공제 및 비용 인정을 온전히 받을 수 있습니다.',
    caution: '단순 계좌이체 내역이나 간이영수증만 보관하면 증빙불비 가산세(2%) 대상이 될 수 있습니다.',
  },
  taxExemptBiz: {
    primary: '계산서 (부가세 없는 면세 계산서) 또는 카드·지출증빙 현금영수증',
    badgeColor: 'bg-emerald-600',
    reason: '농수산물·도서·병원·학원 등 면세사업자와의 거래에서는 부가세 10%가 붙지 않는 "계산서"를 발급받거나 카드로 결제해야 합니다.',
    caution: '면세사업자는 세금계산서를 발행할 수 없으므로 부가세를 별도로 요구하지 않는 것이 정상입니다.',
  },
  freelancer: {
    primary: '원천징수영수증 (3.3% 사업소득 또는 8.8% 기타소득)',
    badgeColor: 'bg-amber-600',
    reason: '사업자등록이 없는 개인 프리랜서·강사에게 용역비를 지급할 때는 세금계산서 대신 3.3%(또는 8.8%)를 떼고 지급한 뒤 다음 달 10일까지 원천세를 신고·납부해야 합니다.',
    caution: '지급명세서(간이지급명세서)를 기한 내 홈택스에 제출해야 인건비 비용 처리가 정상 인정됩니다.',
  },
  smallUnder30k: {
    primary: '간이영수증 또는 거래명세서 + 이체확인증 (단, 카드·현금영수증 우선 권장)',
    badgeColor: 'bg-slate-700',
    reason: '건당 3만원 이하(접대비·경조사비 20만원 이하 등 별도 기준)의 소액 거래는 예외적으로 간이영수증도 비용 처리가 인정됩니다.',
    caution: '거래를 쪼개서 3만원 이하로 반복 결제하면 1건 거래로 보아 가산세가 부과될 수 있으므로 웬만하면 카드 결제를 권장합니다.',
  },
};

export const AccountingProofGuidePage = () => {
  const [target, setTarget] = useState<PayTarget>('generalCorp');
  const rec = RECOMMENDATIONS[target];

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <KnowledgeBreadcrumb subCategory="기초 실무" title="세금계산서·현금영수증·3.3% 지출증빙" />
        <div>
          <span className="text-xs font-semibold text-amber-600 dark:text-amber-400">
            ACCOUNTING &amp; TAX PROOF GUIDE
          </span>
          <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
            세금계산서·현금영수증·3.3% 지출증빙 정리
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            거래 상대와 금액에 따라 어떤 서류를 받아야 회사 비용 처리와 세무 문제가 없는지 바로 판별해 드립니다.
          </p>
        </div>

        {/* 거래 상황별 적격증빙 판별기 */}
        <section className="mt-6 space-y-4">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white">
            🔍 상황별 적격증빙 빠른 판별기
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {(
              [
                { key: 'generalCorp', label: '🏢 일반 사업자 (3만원↑)' },
                { key: 'taxExemptBiz', label: '📚 면세 사업자 (학원·도서 등)' },
                { key: 'freelancer', label: '👤 개인 프리랜서·외주' },
                { key: 'smallUnder30k', label: '🧾 3만원 이하 소액 지출' },
              ] as const
            ).map((btn) => (
              <button
                key={btn.key}
                type="button"
                onClick={() => setTarget(btn.key)}
                aria-pressed={target === btn.key}
                className={`min-h-[44px] rounded-xl px-3 py-2 text-xs font-bold border transition ${
                  target === btn.key
                    ? 'border-amber-500 bg-amber-500 text-white shadow-sm'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-800/40 space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold text-white ${rec.badgeColor}`}>
                권장 증빙
              </span>
              <span className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">
                {rec.primary}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {rec.reason}
            </p>
            <div className="rounded-xl bg-amber-50 border border-amber-200/70 p-3 text-xs text-amber-900 dark:bg-amber-950/30 dark:border-amber-900/40 dark:text-amber-200">
              ⚠️ <strong>주의사항:</strong> {rec.caution}
            </div>
          </div>
        </section>

        {/* 4대 적격증빙 + 원천징수 비교표 */}
        <section className="mt-8">
          <h2 className="text-base font-bold text-slate-900 dark:text-white mb-3">
            📊 한눈에 보는 경리·회계 주요 증빙 비교표
          </h2>
          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-50 text-slate-700 dark:bg-slate-800/80 dark:text-slate-200">
                <tr>
                  <th scope="col" className="px-4 py-3 font-bold">증빙 종류</th>
                  <th scope="col" className="px-4 py-3 font-bold">발행 주체</th>
                  <th scope="col" className="px-4 py-3 font-bold">부가세(10%)</th>
                  <th scope="col" className="px-4 py-3 font-bold">핵심 특징</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-600 dark:text-slate-300">
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900 dark:text-white">세금계산서</td>
                  <td className="px-4 py-3">일반과세자</td>
                  <td className="px-4 py-3">별도 (10%)</td>
                  <td className="px-4 py-3">매입세액 공제 가능 · B2B 표준 증빙</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900 dark:text-white">계산서</td>
                  <td className="px-4 py-3">면세사업자</td>
                  <td className="px-4 py-3">없음 (면세)</td>
                  <td className="px-4 py-3">도서·교육·의료·농수산물 거래 시 수취</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900 dark:text-white">신용·체크카드</td>
                  <td className="px-4 py-3">카드 가맹점</td>
                  <td className="px-4 py-3">일반과세자분 공제</td>
                  <td className="px-4 py-3">별도 서류 요청 없이 자동 적격증빙 처리</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900 dark:text-white">현금영수증(지출증빙)</td>
                  <td className="px-4 py-3">현금 거래 시</td>
                  <td className="px-4 py-3">일반과세자분 공제</td>
                  <td className="px-4 py-3">사업자번호로 발급받아야 비용·매입공제 인정</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900 dark:text-white">원천징수 (3.3% / 8.8%)</td>
                  <td className="px-4 py-3">지급하는 회사</td>
                  <td className="px-4 py-3">해당 없음</td>
                  <td className="px-4 py-3">개인 프리랜서에게 대금 지급 시 원천세 신고 필수</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </div>

      <ToolGuideArticle toolId="accounting-proof-guide" />
      <AdBanner slotId="accounting-proof-footer" />
    </div>
  );
};
