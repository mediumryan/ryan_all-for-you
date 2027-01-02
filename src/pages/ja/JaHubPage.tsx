import { Link } from 'react-router-dom';
import { AdBanner } from '../../components/common/AdBanner';
import { JA_TOOLS } from '../../data/jaTools';

const JA_FAQ = [
  {
    q: '入力した年収や金額はサーバーに送信されますか？',
    a: 'いいえ。すべての計算はお使いのブラウザ内（クライアントサイド）だけで完結し、入力内容を保存・送信することはありません。会員登録やアプリのインストールも不要です。',
  },
  {
    q: '表示される金額はどのくらい正確ですか？',
    a: '国税庁・総務省・厚生労働省・協会けんぽなどの公表資料をもとにした「概算」です。社会保険料率は都道府県や加入する健康保険組合で異なり、各種所得控除や賞与、端数処理の違いでも結果は変わります。最終的な金額は勤務先・自治体・税務署などでご確認ください。',
  },
  {
    q: 'ふるさと納税の控除上限額はどうやって決まりますか？',
    a: '「住民税所得割額の20%（令和9年分以降の寄附は最大193万円）÷（90% − 所得税の限界税率×1.021）＋2,000円」で計算します。年収だけでなく、配偶者控除や扶養控除などの所得控除によって変わります。',
  },
  {
    q: '2026・2027年の「年収の壁」はどう変わりましたか？',
    a: '所得税の課税最低限は、給与所得控除74万円＋基礎控除104万円で年収178万円まで（令和8・9年分）になりました。一方、勤め先で社会保険に入る条件のうち「月額8.8万円（年収約106万円）」の壁は2026年10月に撤廃され、週20時間以上・従業員51人以上（2027年10月から36人以上）などの条件で決まります。健康保険の扶養に入れる「130万円の壁」は残っています。',
  },
  {
    q: '2027年4月からの食料品の消費税1%はどれくらい続きますか？',
    a: '2027年（令和9年）4月1日から2029年（令和11年）3月31日までの2年間です。酒類と外食は10%のまま、新聞の定期購読は8%のままです。一定の定期供給契約や通信販売には経過的な取扱いがあります。',
  },
];

export const JaHubPage = () => {
  return (
    <div className="space-y-8">
      {/* ヒーロー */}
      <section className="rounded-3xl bg-gradient-to-br from-indigo-600 via-indigo-700 to-purple-800 p-6 sm:p-10 text-white shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="rounded-full bg-white/20 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-indigo-100 backdrop-blur-sm">
            All For You • 日本語ツール
          </span>
          <Link
            to="/"
            className="inline-flex items-center gap-1 rounded-xl bg-black/20 px-3.5 py-1.5 text-xs font-semibold text-indigo-100 backdrop-blur-md transition hover:bg-black/30"
          >
            韓国語版トップへ →
          </Link>
        </div>

        <h1 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
          日本の暮らしとお金の計算ツール
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-indigo-100 sm:text-base">
          ふるさと納税・手取り・消費税・年収の壁・新NISAから、年齢・履歴書の早見、失業保険（基本手当）、割引・ポイント還元の計算まで。
          登録なし・無料でかんたんシミュレーションできます。すべての計算はブラウザ内で完結し、入力内容は送信されません。
        </p>

        <div className="mt-6 flex flex-wrap gap-2 text-xs">
          {['登録不要', '100%ブラウザ内で計算', '2027年1月時点の税制に対応', 'スマホ・PC対応'].map((label) => (
            <span
              key={label}
              className="rounded-full bg-white/15 px-3 py-1 font-medium text-white backdrop-blur-sm"
            >
              ✓ {label}
            </span>
          ))}
        </div>
      </section>

      {/* ツールカード */}
      <section className="space-y-4">
        <div className="flex items-end justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">無料ツール {JA_TOOLS.length}選</h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              カードをタップすると、その場で計算を始められます。
            </p>
          </div>
          <span className="shrink-0 rounded-full bg-indigo-50 px-3 py-1 text-[11px] font-bold text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-300">
            {JA_TOOLS.length} tools
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {JA_TOOLS.map((tool) => (
            <Link
              key={tool.id}
              to={tool.path}
              className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-indigo-400 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex items-center justify-between">
                <span className="text-3xl" aria-hidden="true">
                  {tool.icon}
                </span>
                <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-400">
                  {tool.category}
                </span>
              </div>
              <h3 className="mt-3 text-sm font-bold leading-snug text-slate-900 group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400 sm:text-base">
                {tool.title}
              </h3>
              <p className="mt-1.5 flex-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                {tool.description}
              </p>
              <ul className="mt-3 space-y-1 text-[11px] text-slate-600 dark:text-slate-300">
                {tool.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-1.5">
                    <span className="mt-0.5 text-indigo-500 dark:text-indigo-400">・</span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-indigo-600 group-hover:underline dark:text-indigo-400">
                計算してみる →
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* ご利用にあたって */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 text-xs leading-relaxed text-slate-600 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 sm:p-6">
        <h2 className="text-sm font-bold text-slate-900 dark:text-white">ご利用にあたって</h2>
        <ul className="mt-3 space-y-2">
          <li>
            •{' '}
            <strong className="text-slate-800 dark:text-slate-100">すべての計算はブラウザ内で完結</strong>
            ：年収や金額などの入力内容は外部に送信・保存されません。
          </li>
          <li>
            •{' '}
            <strong className="text-slate-800 dark:text-slate-100">料率・税制の基準日は2027年1月1日</strong>
            ：令和8・9年分の所得税（給与所得控除74万円・基礎控除104万円）、令和8年度の社会保険料率、
            令和9年分以降のふるさと納税、2027年4月からの食料品消費税率1%などを反映しています。
          </li>
          <li>
            •{' '}
            <strong className="text-slate-800 dark:text-slate-100">結果は概算（目安）です</strong>
            ：都道府県・自治体・加入する保険組合・各種所得控除・賞与の有無などで実際の金額は変わります。
          </li>
        </ul>
      </section>

      {/* FAQ */}
      <section className="space-y-3">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">よくある質問</h2>
        <div className="space-y-3">
          {JA_FAQ.map((item) => (
            <details
              key={item.q}
              className="group rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
            >
              <summary className="cursor-pointer list-none text-sm font-bold text-slate-800 marker:hidden dark:text-slate-100">
                <span className="mr-2 text-indigo-600 dark:text-indigo-400">Q.</span>
                {item.q}
              </summary>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <AdBanner slotId="ja-hub-footer" />
    </div>
  );
};
