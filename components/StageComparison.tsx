type Side = {
  weeks: [number, number];
  weekLabel: string;
  cost: [number, number];
  costLabel: string;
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
    a: {
      weeks: [2, 4],
      weekLabel: "2〜4週",
      cost: [30, 60],
      costLabel: "¥30〜60万",
      note: "営業・PMが間に入り、仕様書に落とす",
    },
    b: {
      weeks: [1, 2],
      weekLabel: "1〜2週",
      cost: [0, 0],
      costLabel: "開発費に含む",
      note: "現場に伺い、スタッフと経営に聞く",
    },
  },
  {
    no: "02",
    name: "試作（動く形）",
    a: {
      weeks: [6, 10],
      weekLabel: "6〜10週",
      cost: [80, 120],
      costLabel: "¥80〜120万",
      note: "要件が固まってから着手",
    },
    b: {
      weeks: [2, 2],
      weekLabel: "2週",
      cost: [30, 30],
      costLabel: "¥30万〜",
      note: "2週間で触れる形を出す",
    },
  },
  {
    no: "03",
    name: "本番開発",
    a: {
      weeks: [12, 26],
      weekLabel: "3〜6ヶ月",
      cost: [150, 220],
      costLabel: "¥150〜220万",
      note: "分業で並行。連携部分は調整が必要",
    },
    b: {
      weeks: [4, 12],
      weekLabel: "1〜3ヶ月",
      cost: [100, 100],
      costLabel: "¥100万〜",
      note: "設計から運用まで一人で担当",
    },
  },
  {
    no: "04",
    name: "導入・現場定着",
    a: {
      weeks: [4, 8],
      weekLabel: "1〜2ヶ月",
      cost: [40, 50],
      costLabel: "¥40〜50万",
      note: "研修と調整を別工程で実施",
    },
    b: {
      weeks: [2, 4],
      weekLabel: "2〜4週",
      cost: [0, 0],
      costLabel: "開発費に含む",
      note: "現場で試用しながら合わせ込む",
    },
  },
  {
    no: "05",
    name: "運用・改善（1回あたり）",
    a: {
      weeks: [2, 6],
      weekLabel: "2〜6週",
      cost: [20, 60],
      costLabel: "¥20〜60万",
      note: "見積 → 承認 → 実装の往復",
    },
    b: {
      weeks: [1, 1],
      weekLabel: "同じ週",
      cost: [20, 40],
      costLabel: "月¥20〜40万",
      note: "週次で反映。判断も同じ人",
    },
  },
];

const TOTAL: Row = {
  no: "計",
  name: "初期（01〜04）",
  a: {
    weeks: [24, 48],
    weekLabel: "6〜11ヶ月",
    cost: [300, 450],
    costLabel: "¥300〜450万",
    note: "体制・契約により変動",
  },
  b: {
    weeks: [9, 20],
    weekLabel: "2〜5ヶ月",
    cost: [130, 130],
    costLabel: "¥130万〜",
    note: "運用は別途",
  },
};

const WEEKS_MAX = 48;
const COST_MAX = 450;

function RangeBar({
  min,
  max,
  scale,
  tone,
}: {
  min: number;
  max: number;
  scale: number;
  tone: "muted" | "gold";
}) {
  const left = Math.max(0, Math.min(100, (min / scale) * 100));
  const width = Math.max(2, Math.min(100 - left, ((max - min) / scale) * 100));
  return (
    <div className="relative mt-1.5 h-2 w-full rounded-full bg-white/[0.06]" aria-hidden="true">
      <div
        className={`absolute inset-y-0 rounded-full ${tone === "gold" ? "bg-gold" : "bg-paper/30"}`}
        style={{ left: `${left}%`, width: `${width}%` }}
      />
    </div>
  );
}

function Cell({
  side,
  tone,
  emphasis,
}: {
  side: Side;
  tone: "muted" | "gold";
  emphasis?: boolean;
}) {
  const strong = tone === "gold" ? "text-paper/90" : "text-paper/70";
  return (
    <div className={emphasis ? "px-4 py-4" : "px-4 py-3.5"}>
      <div className="flex items-baseline justify-between gap-2 text-xs">
        <span className="text-paper/40">期間</span>
        <span className={`font-bold ${strong}`}>{side.weekLabel}</span>
      </div>
      <RangeBar min={side.weeks[0]} max={side.weeks[1]} scale={WEEKS_MAX} tone={tone} />

      <div className="mt-2.5 flex items-baseline justify-between gap-2 text-xs">
        <span className="text-paper/40">費用</span>
        <span className={`font-bold ${strong}`}>{side.costLabel}</span>
      </div>
      <RangeBar min={side.cost[0]} max={side.cost[1]} scale={COST_MAX} tone={tone} />

      <p className="mt-2 text-[11px] leading-relaxed text-paper/45">{side.note}</p>
    </div>
  );
}

function Dots({ n, tone }: { n: number; tone: "muted" | "gold" }) {
  return (
    <span className="flex gap-1.5" aria-hidden="true">
      {[1, 2, 3, 4, 5].map((i) => (
        <span
          key={i}
          className={`h-2.5 w-2.5 rounded-full ${
            i <= n
              ? tone === "gold"
                ? "bg-gold"
                : "bg-paper/40"
              : "border border-gold/25 bg-transparent"
          }`}
        />
      ))}
    </span>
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
          <div className="mt-1.5 text-[11px] text-paper/65">
            <span className="font-bold">{row.a.weekLabel}</span>
            <span className="mx-1 text-paper/30">/</span>
            <span className="font-bold">{row.a.costLabel}</span>
          </div>
          <RangeBar min={row.a.weeks[0]} max={row.a.weeks[1]} scale={WEEKS_MAX} tone="muted" />
          <p className="mt-1.5 text-[10px] leading-relaxed text-paper/40">{row.a.note}</p>
        </div>
        <div>
          <p className="text-[10px] text-gold/70">Neutron（一人）</p>
          <div className="mt-1.5 text-[11px] text-paper/85">
            <span className="font-bold">{row.b.weekLabel}</span>
            <span className="mx-1 text-paper/25">/</span>
            <span className="font-bold">{row.b.costLabel}</span>
          </div>
          <RangeBar min={row.b.weeks[0]} max={row.b.weeks[1]} scale={WEEKS_MAX} tone="gold" />
          <p className="mt-1.5 text-[10px] leading-relaxed text-paper/40">{row.b.note}</p>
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
          { label: "最初の動く形まで", a: "6〜10週", b: "2週" },
          { label: "現場定着（当社評価）", a: "2 / 5", b: "4 / 5" },
        ].map((s) => (
          <div key={s.label} className="rounded-xl border border-gold/20 bg-card/40 p-4">
            <p className="text-[10px] tracking-phi text-paper/40">{s.label}</p>
            <div className="mt-2 flex flex-wrap items-baseline gap-2">
              <span className="text-sm text-paper/55">{s.a}</span>
              <span className="text-gold">→</span>
              <span className="text-lg font-extrabold text-paper/90">{s.b}</span>
            </div>
          </div>
        ))}
      </div>

      {/* desktop table */}
      <div className="mt-6 hidden overflow-hidden rounded-2xl border border-gold/25 md:block">
        <div className="grid grid-cols-[140px_1fr_1fr] bg-deep2/80 text-xs">
          <div className="px-4 py-3 font-bold text-paper/50">段階</div>
          <div className="px-4 py-3 font-bold text-paper/70">一般的な開発会社</div>
          <div className="px-4 py-3 font-bold text-gold">Neutron（一人）</div>
        </div>

        {ROWS.map((row) => (
          <div key={row.no} className="grid grid-cols-[140px_1fr_1fr] border-t border-gold/15">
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

        <div className="grid grid-cols-[140px_1fr_1fr] border-t-2 border-gold/40 bg-gold/[0.05]">
          <div className="px-4 py-4">
            <span className="text-[10px] tracking-phi text-gold">{TOTAL.no}</span>
            <p className="mt-1 text-sm font-extrabold text-gold">{TOTAL.name}</p>
          </div>
          <div className="border-l border-gold/10">
            <Cell side={TOTAL.a} tone="muted" emphasis />
          </div>
          <div className="border-l border-gold/10">
            <Cell side={TOTAL.b} tone="gold" emphasis />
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
          <div className="mt-3 flex items-center gap-3">
            <Dots n={2} tone="muted" />
            <span className="text-sm text-paper/55">2 / 5</span>
          </div>
          <p className="mt-2 text-[11px] leading-relaxed text-paper/45">
            要件定義と導入が別工程。現場の例外が反映されにくく、使われなくなることがあります。
          </p>
        </div>
        <div className="rounded-xl border border-gold/40 bg-gold/[0.06] p-4">
          <p className="text-xs font-bold text-gold">現場に定着するか（当社評価）</p>
          <div className="mt-3 flex items-center gap-3">
            <Dots n={4} tone="gold" />
            <span className="text-sm font-bold text-paper/85">4 / 5</span>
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
