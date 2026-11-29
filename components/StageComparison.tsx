type Side = {
  week: string;
  cost: string;
  note: string;
};

type Row = {
  no: string;
  name: string;
  a: Side;
  b: Side;
};

const ROWS: Row[] = [
  {
    no: "01",
    name: "相談・要件定義",
    a: { week: "2〜4週", cost: "¥30〜60万", note: "営業・PMが間に入り、仕様書に落とす" },
    b: { week: "1〜2週", cost: "開発費に含む", note: "現場に伺い、スタッフと経営に聞く" },
  },
  {
    no: "02",
    name: "テスト版（2週間）",
    a: { week: "6〜10週", cost: "¥80〜120万", note: "要件が固まってから着手" },
    b: { week: "2週", cost: "¥30万〜", note: "触れるテスト版を先に出す" },
  },
  {
    no: "03",
    name: "本番開発",
    a: { week: "3〜6ヶ月", cost: "¥150〜220万", note: "分業で並行。連携部分は調整が必要" },
    b: { week: "1〜3ヶ月", cost: "¥100万〜", note: "設計から運用まで一人で担当" },
  },
  {
    no: "04",
    name: "導入・定着",
    a: { week: "1〜2ヶ月", cost: "¥40〜50万", note: "研修と調整を別工程で実施" },
    b: { week: "2〜4週", cost: "開発費に含む", note: "現場で試用しながら合わせ込む" },
  },
  {
    no: "05",
    name: "運用・改善（1回）",
    a: { week: "2〜6週", cost: "¥20〜60万", note: "見積 → 承認 → 実装の往復" },
    b: { week: "同じ週", cost: "月¥20〜40万", note: "週次で反映。判断も同じ人" },
  },
];

const TOTAL: Row = {
  no: "計",
  name: "初期（01〜04）",
  a: { week: "6〜11ヶ月", cost: "¥300〜450万", note: "体制・契約により変動" },
  b: { week: "2〜5ヶ月", cost: "¥130万〜", note: "運用は別途" },
};

function Cell({ side, tone }: { side: Side; tone: "muted" | "gold" }) {
  return (
    <div className="px-4 py-4">
      <div className="grid grid-cols-2 gap-3">
        <div>
          <p className="text-[10px] text-paper/40">期間</p>
          <p className={`mt-0.5 text-sm font-extrabold ${tone === "gold" ? "text-paper/90" : "text-paper/70"}`}>
            {side.week}
          </p>
        </div>
        <div>
          <p className="text-[10px] text-paper/40">費用</p>
          <p className={`mt-0.5 text-sm font-extrabold ${tone === "gold" ? "text-gold" : "text-paper/70"}`}>
            {side.cost}
          </p>
        </div>
      </div>
      <p className="mt-2 text-[11px] leading-relaxed text-paper/45">{side.note}</p>
    </div>
  );
}

function Bar({
  label,
  value,
  max,
  text,
  tone,
}: {
  label: string;
  value: number;
  max: number;
  text: string;
  tone: "muted" | "gold";
}) {
  return (
    <div className="flex items-center gap-3">
      <span className="w-[112px] shrink-0 text-[11px] leading-tight text-paper/55">{label}</span>
      <div className="h-3.5 flex-1 overflow-hidden rounded-sm bg-white/[0.06]">
        <div
          className={`h-full rounded-sm ${tone === "gold" ? "bg-gold" : "bg-paper/30"}`}
          style={{ width: `${Math.round((value / max) * 100)}%` }}
        />
      </div>
      <span className={`w-[104px] shrink-0 text-right text-xs font-bold ${tone === "gold" ? "text-gold" : "text-paper/70"}`}>
        {text}
      </span>
    </div>
  );
}

function MobileCard({ row, total }: { row: Row; total?: boolean }) {
  return (
    <div
      className={`rounded-xl border p-4 ${
        total ? "border-gold/40 bg-gold/[0.05]" : "border-gold/20 bg-card/40"
      }`}
    >
      <div className="flex items-baseline gap-2">
        <span className="text-[10px] tracking-phi text-gold">{row.no}</span>
        <p className={`text-sm font-bold ${total ? "text-gold" : ""}`}>{row.name}</p>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-3">
        <div>
          <p className="text-[10px] text-paper/40">一般的な開発会社</p>
          <p className="mt-1 text-sm font-extrabold text-paper/70">{row.a.week}</p>
          <p className="text-sm font-extrabold text-paper/70">{row.a.cost}</p>
          <p className="mt-1 text-[10px] leading-relaxed text-paper/40">{row.a.note}</p>
        </div>
        <div>
          <p className="text-[10px] text-gold/70">Neutron（一人）</p>
          <p className="mt-1 text-sm font-extrabold text-paper/90">{row.b.week}</p>
          <p className="text-sm font-extrabold text-gold">{row.b.cost}</p>
          <p className="mt-1 text-[10px] leading-relaxed text-paper/40">{row.b.note}</p>
        </div>
      </div>
    </div>
  );
}

export default function StageComparison() {
  return (
    <div>
      {/* summary */}
      <div className="grid gap-3 sm:grid-cols-3">
        {[
          { label: "初期費用（目安）", a: "¥300〜450万", b: "¥130万〜" },
          { label: "初期期間（目安）", a: "6〜11ヶ月", b: "2〜5ヶ月" },
          { label: "最初のテスト版まで", a: "6〜10週", b: "2週" },
        ].map((s) => (
          <div key={s.label} className="rounded-xl border border-gold/20 bg-card/40 p-4">
            <p className="text-[10px] tracking-phi text-paper/40">{s.label}</p>
            <div className="mt-2 flex flex-wrap items-baseline gap-2">
              <span className="text-sm text-paper/55">{s.a}</span>
              <span className="text-gold">→</span>
              <span className="text-xl font-extrabold text-paper/90">{s.b}</span>
            </div>
          </div>
        ))}
      </div>

      {/* simple bars */}
      <div className="mt-6 space-y-5 rounded-2xl border border-gold/25 bg-card/30 p-5 md:p-6">
        <div>
          <p className="text-xs font-bold text-paper/60">初期費用（01〜04）</p>
          <div className="mt-3 space-y-2.5">
            <Bar label="一般的な開発会社" value={450} max={450} text="¥300〜450万" tone="muted" />
            <Bar label="Neutron（一人）" value={130} max={450} text="¥130万〜" tone="gold" />
          </div>
        </div>
        <div>
          <p className="text-xs font-bold text-paper/60">初期期間（01〜04）</p>
          <div className="mt-3 space-y-2.5">
            <Bar label="一般的な開発会社" value={11} max={11} text="6〜11ヶ月" tone="muted" />
            <Bar label="Neutron（一人）" value={5} max={11} text="2〜5ヶ月" tone="gold" />
          </div>
        </div>
        <p className="text-[11px] leading-relaxed text-paper/40">
          バーは各レンジの上限で描画しています。実際の金額・期間は下の表のとおり幅があります。
        </p>
      </div>

      {/* desktop table */}
      <div className="mt-6 hidden overflow-hidden rounded-2xl border border-gold/25 md:block">
        <div className="grid grid-cols-[150px_1fr_1fr] bg-deep2/80 text-xs">
          <div className="px-4 py-3 font-bold text-paper/50">段階</div>
          <div className="px-4 py-3 font-bold text-paper/70">一般的な開発会社</div>
          <div className="px-4 py-3 font-bold text-gold">Neutron（一人）</div>
        </div>

        {ROWS.map((row) => (
          <div key={row.no} className="grid grid-cols-[150px_1fr_1fr] border-t border-gold/15">
            <div className="px-4 py-4">
              <span className="text-[10px] tracking-phi text-gold">{row.no}</span>
              <p className="mt-1 text-sm font-bold leading-snug">{row.name}</p>
            </div>
            <div className="border-l border-gold/10">
              <Cell side={row.a} tone="muted" />
            </div>
            <div className="border-l border-gold/10 bg-gold/[0.02]">
              <Cell side={row.b} tone="gold" />
            </div>
          </div>
        ))}

        <div className="grid grid-cols-[150px_1fr_1fr] border-t-2 border-gold/40 bg-gold/[0.05]">
          <div className="px-4 py-4">
            <span className="text-[10px] tracking-phi text-gold">{TOTAL.no}</span>
            <p className="mt-1 text-sm font-extrabold text-gold">{TOTAL.name}</p>
          </div>
          <div className="border-l border-gold/10">
            <Cell side={TOTAL.a} tone="muted" />
          </div>
          <div className="border-l border-gold/10">
            <Cell side={TOTAL.b} tone="gold" />
          </div>
        </div>
      </div>

      {/* mobile cards */}
      <div className="mt-6 space-y-3 md:hidden">
        {ROWS.map((row) => (
          <MobileCard key={row.no} row={row} />
        ))}
        <MobileCard row={TOTAL} total />
      </div>

      {/* retention */}
      <div className="mt-4 grid gap-3 md:grid-cols-2">
        <div className="rounded-xl border border-gold/20 bg-card/40 p-4">
          <p className="text-xs font-bold text-paper/60">現場に定着するか（当社評価）</p>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-extrabold text-paper/55">2</span>
            <span className="text-xs text-paper/40">/ 5</span>
          </div>
          <p className="mt-2 text-[11px] leading-relaxed text-paper/45">
            要件定義と導入が別工程。現場の例外が反映されにくく、使われなくなることがあります。
          </p>
        </div>
        <div className="rounded-xl border border-gold/40 bg-gold/[0.06] p-4">
          <p className="text-xs font-bold text-gold">現場に定着するか（当社評価）</p>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-extrabold text-gold">4</span>
            <span className="text-xs text-gold/60">/ 5</span>
          </div>
          <p className="mt-2 text-[11px] leading-relaxed text-paper/55">
            現場視察と試用が前提。例外を最初から組み込み、使われる形まで直します。
          </p>
        </div>
      </div>

      <p className="mt-4 text-[11px] leading-relaxed text-paper/40">
        ※ 一般的な受託開発の相場感をもとにした目安です。実際の費用・期間は要件・契約により変動します。
        05の運用・改善は初期費用に含みません。
      </p>
      <p className="mt-1 text-[11px] leading-relaxed text-paper/40">
        ※ 「現場に定着するか」は当社の経験に基づく定性的な評価で、統計的な数値ではありません。
      </p>
    </div>
  );
}
