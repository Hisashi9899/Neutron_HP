const ROWS = [
  { axis: "体制", a: "PM・デザイナー・エンジニア2〜3名・インフラ", b: "1名（設計〜運用）" },
  { axis: "月額の目安", a: "4〜5人月で ¥3.0〜4.5M", b: "¥0.8〜1.0M" },
  { axis: "最初に動くものが出るまで", a: "6〜10週間", b: "2週間" },
  { axis: "仕様変更", a: "見積 → 承認 → 実装の往復", b: "週次で調整" },
  { axis: "現場との接点", a: "PM経由（翻訳が入る）", b: "直接" },
  { axis: "引き継ぎ", a: "担当者に依存しやすい", b: "文書＋リポジトリで納品" },
];

export default function ComparisonTable() {
  return (
    <>
      {/* mobile: stacked cards */}
      <div className="grid gap-3 md:grid-cols-2 lg:hidden">
        {ROWS.map((r) => (
          <div key={r.axis} className="rounded-xl border border-gold/20 bg-card/40 p-4">
            <p className="text-xs font-bold text-gold">{r.axis}</p>
            <div className="mt-2 grid grid-cols-2 gap-3">
              <div>
                <p className="text-[10px] text-paper/40">一般的な開発会社</p>
                <p className="mt-1 text-[12px] leading-relaxed text-paper/60">{r.a}</p>
              </div>
              <div>
                <p className="text-[10px] text-gold/70">Neutron（一人）</p>
                <p className="mt-1 text-[12px] leading-relaxed text-paper/85">{r.b}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* desktop: table */}
      <div className="hidden overflow-x-auto rounded-2xl border border-gold/25 lg:block">
        <table className="w-full min-w-[720px] border-collapse text-left text-sm">
          <thead>
            <tr className="bg-deep2/80 text-paper/80">
              <th className="px-5 py-4 font-bold">比較軸</th>
              <th className="px-5 py-4 font-bold">一般的な開発会社</th>
              <th className="px-5 py-4 font-bold text-gold">Neutron（一人）</th>
            </tr>
          </thead>
          <tbody className="text-paper/70">
            {ROWS.map((r) => (
              <tr key={r.axis} className="border-t border-gold/15">
                <td className="px-5 py-4">{r.axis}</td>
                <td className="px-5 py-4">{r.a}</td>
                <td className="px-5 py-4 text-paper/85">{r.b}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
