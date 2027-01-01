import { useState } from 'react';
import { AdBanner } from '../../components/common/AdBanner';
import { calcFurusatoLimit, FURUSATO_SELF_BURDEN } from '../../utils/jaTax';

type FamilyType = 'single' | 'dual' | 'spouse';

const FAMILY_OPTIONS: { key: FamilyType; label: string; note: string }[] = [
  { key: 'single', label: '独身', note: '配偶者控除なし' },
  { key: 'dual', label: '共働き', note: '配偶者控除なし' },
  { key: 'spouse', label: '配偶者を扶養', note: '配偶者控除あり（専業主婦・主夫など）' },
];

const WAGE_PRESETS = [300, 400, 500, 600, 700, 800, 1000];

export const FurusatoTaxPage = () => {
  const [wageMan, setWageMan] = useState<number>(500);
  const [familyType, setFamilyType] = useState<FamilyType>('single');
  const [dependents, setDependents] = useState<number>(0);
  const [hasSocialInsurance, setHasSocialInsurance] = useState<boolean>(true);
  const [copied, setCopied] = useState(false);

  const annualIncome = Math.round(Math.max(0, wageMan) * 10000);
  const result = calcFurusatoLimit({
    annualIncome,
    hasSpouseDeduction: familyType === 'spouse',
    dependents,
    hasSocialInsurance,
  });

  const fmt = (n: number) => `${Math.round(n).toLocaleString('ja-JP')}円`;
  const ratePct = `${Math.round(result.incomeTaxRate * 100)}%`;

  const handleCopy = () => {
    navigator.clipboard.writeText(String(result.limit));
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-8">
        <div>
          <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
            FURUSATO TAX DEDUCTION LIMIT SIMULATOR
          </span>
          <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
            ふるさと納税 控除上限額シミュレーター
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            年収・家族構成から、自己負担2,000円で収まる「ふるさと納税の控除上限額」の目安を計算します。
          </p>
        </div>

        {/* 年収入力 */}
        <div className="mt-6 space-y-5">
          <div>
            <label
              htmlFor="furusato-wage"
              className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              年収（給与収入・額面）
            </label>
            <div className="flex items-center gap-2">
              <input
                id="furusato-wage"
                type="number"
                inputMode="numeric"
                min={0}
                step={10}
                value={wageMan || ''}
                onChange={(e) => setWageMan(Math.max(0, Number(e.target.value)))}
                className="w-full min-h-[48px] rounded-xl border border-slate-300 bg-white px-4 py-2.5 font-mono text-base font-bold text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
              <span className="shrink-0 text-sm font-bold text-slate-600 dark:text-slate-300">万円</span>
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {WAGE_PRESETS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setWageMan(preset)}
                  className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                    wageMan === preset
                      ? 'bg-indigo-600 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {preset}万円
                </button>
              ))}
            </div>
          </div>

          {/* 家族構成 */}
          <div>
            <span className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
              家族構成
            </span>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              {FAMILY_OPTIONS.map((opt) => (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => setFamilyType(opt.key)}
                  aria-pressed={familyType === opt.key}
                  className={`min-h-[56px] rounded-xl border px-3 py-2 text-left transition ${
                    familyType === opt.key
                      ? 'border-indigo-600 bg-indigo-600 text-white shadow-sm'
                      : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  <span className="block text-xs font-bold">{opt.label}</span>
                  <span
                    className={`mt-0.5 block text-[10px] ${
                      familyType === opt.key ? 'text-indigo-100' : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {opt.note}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* 扶養家族 */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <span className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                扶養家族の人数（一般扶養親族）
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setDependents((n) => Math.max(0, n - 1))}
                  aria-label="扶養家族を1人減らす"
                  className="h-11 w-11 rounded-xl border border-slate-200 bg-slate-50 text-lg font-bold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  −
                </button>
                <div className="flex h-11 flex-1 items-center justify-center rounded-xl border border-slate-300 bg-white font-mono text-base font-bold text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white">
                  {dependents}人
                </div>
                <button
                  type="button"
                  onClick={() => setDependents((n) => Math.min(5, n + 1))}
                  aria-label="扶養家族を1人増やす"
                  className="h-11 w-11 rounded-xl border border-slate-200 bg-slate-50 text-lg font-bold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  ＋
                </button>
              </div>
              <p className="mt-1.5 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                16歳以上19歳未満・23歳以上の扶養親族（所得税38万円／住民税33万円）。19〜23歳の特定扶養親族や16歳未満の子どもは控除額が異なります。
              </p>
            </div>

            <div className="flex flex-col justify-center">
              <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
                <input
                  type="checkbox"
                  checked={hasSocialInsurance}
                  onChange={(e) => setHasSocialInsurance(e.target.checked)}
                  className="h-4 w-4 accent-indigo-600"
                />
                <span>
                  会社の社会保険に加入している
                  <span className="mt-0.5 block text-[10px] font-normal text-slate-500 dark:text-slate-400">
                    社会保険料を年収の15%と概算して控除します
                  </span>
                </span>
              </label>
            </div>
          </div>
        </div>

        {/* 結果カード */}
        <div className="mt-7 rounded-2xl bg-gradient-to-br from-indigo-600 to-blue-700 p-5 text-white shadow-lg sm:p-6">
          <div className="flex flex-col justify-between gap-3 border-b border-white/20 pb-4 sm:flex-row sm:items-center">
            <div>
              <span className="text-xs text-indigo-100">控除上限額の目安</span>
              <div className="mt-1 font-mono text-3xl font-black sm:text-4xl">
                {fmt(result.limit)}
              </div>
            </div>
            <button
              type="button"
              onClick={handleCopy}
              className="self-start rounded-xl bg-white/20 px-4 py-2 text-xs font-bold backdrop-blur-sm transition hover:bg-white/30 sm:self-center"
            >
              {copied ? '✅ コピーしました' : '📋 金額をコピー'}
            </button>
          </div>

          <p className="mt-4 text-xs leading-relaxed text-indigo-100">
            {result.limit > 0 ? (
              <>
                この金額まで寄附すると、自己負担は
                <strong className="font-bold text-white">{FURUSATO_SELF_BURDEN.toLocaleString('ja-JP')}円</strong>
                で済むと見込まれます（上限を超えた分は全額自己負担になります）。
              </>
            ) : (
              '住民税の所得割が課税されていないため、ふるさと納税の控除（特例分）は受けられません（寄附しても2,000円の自己負担のみ）。'
            )}
          </p>

          <div className="mt-4 grid grid-cols-2 gap-3 text-xs sm:grid-cols-3">
            <div>
              <span className="text-indigo-200">給与所得（収入−給与所得控除）</span>
              <div className="mt-0.5 font-mono text-sm font-bold">{fmt(result.salaryIncome)}</div>
            </div>
            <div>
              <span className="text-indigo-200">社会保険料（概算）</span>
              <div className="mt-0.5 font-mono text-sm font-bold">{fmt(result.socialInsurance)}</div>
            </div>
            <div>
              <span className="text-indigo-200">所得税の課税所得</span>
              <div className="mt-0.5 font-mono text-sm font-bold">{fmt(result.incomeTaxable)}</div>
            </div>
            <div>
              <span className="text-indigo-200">所得税の限界税率</span>
              <div className="mt-0.5 font-mono text-sm font-bold">{ratePct}</div>
            </div>
            <div>
              <span className="text-indigo-200">住民税所得割額（概算）</span>
              <div className="mt-0.5 font-mono text-sm font-bold">{fmt(result.residentIncomeLevy)}</div>
            </div>
            <div>
              <span className="text-indigo-200">適用される基礎控除（所得税）</span>
              <div className="mt-0.5 font-mono text-sm font-bold">{fmt(result.kisoKojo)}</div>
            </div>
          </div>
        </div>

        {/* 控除の内訳 */}
        {result.limit > 0 && (
          <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800">
            <div className="border-b border-slate-200 bg-slate-50 px-4 py-3 text-xs font-bold text-slate-700 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-200">
              内訳（上限額を寄附した場合の控除額の目安）
            </div>
            <table className="w-full text-left text-xs">
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                <tr>
                  <td className="px-4 py-2.5 text-slate-600 dark:text-slate-300">自己負担</td>
                  <td className="px-4 py-2.5 text-right font-mono font-bold text-slate-900 dark:text-white">
                    {fmt(FURUSATO_SELF_BURDEN)}
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-2.5 text-slate-600 dark:text-slate-300">
                    所得税からの控除（限界税率 {ratePct}）
                  </td>
                  <td className="px-4 py-2.5 text-right font-mono font-bold text-indigo-600 dark:text-indigo-400">
                    {fmt(result.incomeTaxRelief)}
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-2.5 text-slate-600 dark:text-slate-300">
                    住民税からの控除（基本分 10%）
                  </td>
                  <td className="px-4 py-2.5 text-right font-mono font-bold text-indigo-600 dark:text-indigo-400">
                    {fmt(result.residentBasicRelief)}
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-2.5 text-slate-600 dark:text-slate-300">
                    住民税からの控除（特例分）
                  </td>
                  <td className="px-4 py-2.5 text-right font-mono font-bold text-indigo-600 dark:text-indigo-400">
                    {fmt(result.residentSpecialRelief)}
                  </td>
                </tr>
                <tr className="bg-slate-50 dark:bg-slate-800/40">
                  <td className="px-4 py-2.5 font-bold text-slate-800 dark:text-slate-100">控除合計</td>
                  <td className="px-4 py-2.5 text-right font-mono font-bold text-slate-900 dark:text-white">
                    {fmt(result.limit)}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        {result.specialCapApplied && (
          <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50/80 px-4 py-3 text-xs leading-relaxed text-amber-800 dark:border-amber-900/50 dark:bg-amber-950/30 dark:text-amber-200">
            ※ 令和9年分以降の寄附では、住民税の特例分の控除が「住民税所得割額の20%」または「193万円」のいずれか低い額が上限です。高所得のため193万円の上限に達しています。
          </p>
        )}

        {/* 解説 */}
        <article className="mt-8 space-y-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-5 text-xs leading-relaxed text-slate-600 dark:border-slate-800 dark:bg-slate-800/30 dark:text-slate-300">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white">
            💡 控除上限額の計算式と注意点
          </h2>
          <p>
            •{' '}
            <strong className="text-slate-800 dark:text-slate-100">控除上限額（令和9年分以降の寄附）</strong>
            ＝ 住民税所得割額×20%（最大193万円）÷（90% − 所得税の限界税率×1.021）＋2,000円
          </p>
          <p>
            • 所得税の限界税率は、課税所得195万円以下5%、330万円以下10%、695万円以下20%、900万円以下23%…と段階的に上がります。
          </p>
          <p>
            • 令和8・9年分の所得税は「給与所得控除 最低74万円」「基礎控除 最大104万円」、住民税は「基礎控除43万円のまま」「給与所得控除 最低74万円」を前提に計算しています。
          </p>
          <p>
            • 社会保険料は年収の15%と仮定した簡易計算です。実際の健康保険料・厚生年金保険料は都道府県や標準報酬月額で変わるため、上限額は数万円単位で変わることがあります。
          </p>
          <p>
            • 医療費控除や住宅ローン控除（初年）などで確定申告をする場合、ふるさと納税も確定申告で寄附金控除の申告が必要です。
          </p>
          <p>
            •{' '}
            <strong className="text-slate-800 dark:text-slate-100">ワンストップ特例制度</strong>
            は、寄附先が5自治体以内で、もともと確定申告が不要な人が対象です。5自治体を超える場合や確定申告をする場合は、すべての寄附を確定申告で申告します。
          </p>
          <p>
            • 寄附した年の所得で控除額が決まり、所得税は翌年の確定申告、住民税は翌年度の住民税から減額されます。控除対象になる寄附金は総所得金額等の30%（所得税は40%）が上限です。
          </p>
          <p>
            • この結果は国税庁・総務省の公表資料をもとにした概算です。正確な上限額はお住まいの市区町村や税務署、税理士にご確認ください。
          </p>
        </article>
      </div>

      <AdBanner slotId="ja-furusato-tax" />
    </div>
  );
};
