const GOLD = "#C9A86A";
const PAPER = "#E7EAF3";
const MUTED = "#8B96B0";
const ROSE = "#E08A8A";
const DARK = "#0C122B";

const BUDGET = [
  { label: "発注者", pct: 100, len: 324, op: 0.9 },
  { label: "元請け", pct: 75, len: 243, op: 0.72 },
  { label: "二次請け", pct: 58, len: 188, op: 0.56 },
  { label: "実装", pct: 45, len: 146, op: 0.42 },
];

const BAR_X = 118;
const FULL = 324;

export default function StructureDiagram() {
  return (
    <div className="overflow-x-auto">
      <svg
        viewBox="0 0 1040 420"
        className="h-auto w-full min-w-[900px]"
        role="img"
        aria-label="多重下請けでは予算・情報・時間が層ごとに失われ、一人請負では直接つながることを示した図"
      >
        <defs>
          <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill={GOLD} />
          </marker>
          <marker id="arrowRose" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill={ROSE} />
          </marker>
        </defs>

        {/* ---------------- left: layered ---------------- */}
        <rect x="0" y="0" width="500" height="420" rx="16" fill={DARK} stroke="rgba(201,168,106,0.25)" />
        <text x="28" y="44" fill={GOLD} fontSize="17" fontWeight="700">多重下請け</text>
        <text x="28" y="66" fill={MUTED} fontSize="11">同じ予算が、層ごとに削られていく</text>

        {BUDGET.map((b, i) => {
          const y = 92 + i * 36;
          return (
            <g key={b.label}>
              <text x="28" y={y + 13} fill={PAPER} fontSize="10">{b.label}</text>
              <rect x={BAR_X} y={y} width={FULL} height="18" rx="3" fill="none" stroke="rgba(201,168,106,0.14)" />
              <rect x={BAR_X} y={y} width={b.len} height="18" rx="3" fill={GOLD} opacity={b.op} />
              <text x={BAR_X + b.len + 8} y={y + 13} fill={PAPER} fontSize="11" fontWeight="700">
                {b.pct}%
              </text>
            </g>
          );
        })}

        <text x="28" y="252" fill={GOLD} fontSize="12" fontWeight="700">
          同じ予算でも、実装に届くのは約半分。
        </text>

        <line x1="28" y1="270" x2="470" y2="270" stroke="rgba(201,168,106,0.14)" />

        {/* timeline */}
        <text x="28" y="292" fill={MUTED} fontSize="10">期間</text>
        <rect x="28" y="300" width="110" height="10" fill={GOLD} opacity="0.28" />
        <rect x="138" y="300" width="85" height="10" fill={GOLD} opacity="0.42" />
        <rect x="223" y="300" width="95" height="10" fill={GOLD} opacity="0.58" />
        <rect x="318" y="300" width="152" height="10" fill={GOLD} opacity="0.78" />
        <g fill={MUTED} fontSize="9">
          <text x="30" y="326">見積</text>
          <text x="141" y="326">承認</text>
          <text x="226" y="326">再委託</text>
          <text x="321" y="326">実装</text>
        </g>
        <text x="470" y="326" textAnchor="end" fill={PAPER} fontSize="10" fontWeight="700">6〜10週間</text>

        {/* change loop */}
        <path d="M470 352 C470 382 28 382 28 352" fill="none" stroke={ROSE} strokeWidth="1.5" strokeDasharray="4 4" markerEnd="url(#arrowRose)" />
        <text x="28" y="400" fill={ROSE} fontSize="11" fontWeight="700">変更1回の往復: 2〜6週間</text>
        <text x="28" y="415" fill={MUTED} fontSize="9">待ち時間と、言い換えが工程に埋め込まれる</text>

        {/* ---------------- right: one owner ---------------- */}
        <rect x="540" y="0" width="500" height="420" rx="16" fill={DARK} stroke="rgba(201,168,106,0.45)" />
        <text x="568" y="44" fill={GOLD} fontSize="17" fontWeight="700">Neutron（一人）</text>
        <text x="568" y="66" fill={MUTED} fontSize="11">層がない。翻訳も待ちもない。</text>

        <rect x="568" y="92" width="444" height="20" rx="3" fill={GOLD} opacity="0.85" />
        <text x="790" y="106" textAnchor="middle" fill={DARK} fontSize="11" fontWeight="700">実装に 100%</text>

        <line x1="568" y1="152" x2="1012" y2="152" stroke={GOLD} strokeWidth="2" markerEnd="url(#arrow)" markerStart="url(#arrow)" />
        <text x="790" y="144" textAnchor="middle" fill={PAPER} fontSize="10">直接のやり取り（営業もPMもいない）</text>

        <text x="568" y="186" fill={MUTED} fontSize="10">期間</text>
        <rect x="568" y="194" width="444" height="10" fill={GOLD} opacity="0.78" />
        <text x="568" y="222" fill={PAPER} fontSize="11" fontWeight="700">最初の動く形: 2週間</text>

        <path d="M1012 258 C1012 282 940 282 940 258" fill="none" stroke={GOLD} strokeWidth="1.5" />
        <text x="568" y="266" fill={GOLD} fontSize="11" fontWeight="700">変更は同じ週に反映</text>

        <g fill={PAPER} fontSize="11">
          <text x="568" y="306">・管理費・再委託費が乗らない</text>
          <text x="568" y="330">・現場の言葉が、そのまま要件になる</text>
          <text x="568" y="354">・判断と実装が、同じ人にある</text>
        </g>
        <text x="568" y="392" fill={MUTED} fontSize="10">空いた分は、時間と品質に回る</text>
      </svg>
    </div>
  );
}
