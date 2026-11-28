const GOLD = "#C9A86A";
const GOLD_SOFT = "#8f7a4e";
const PAPER = "#E7EAF3";
const MUTED = "#8B96B0";
const ROSE = "#E08A8A";

export default function StructureDiagram() {
  return (
    <div className="overflow-x-auto">
      <svg
        viewBox="0 0 1040 430"
        className="h-auto w-full min-w-[900px]"
        role="img"
        aria-label="多重下請けでは金額・情報・時間が層ごとに失われ、一人請負では直接つながることを示した図"
      >
        <defs>
          <linearGradient id="ribbonMulti" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor={GOLD} stopOpacity="0.95" />
            <stop offset="100%" stopColor={GOLD} stopOpacity="0.35" />
          </linearGradient>
          <linearGradient id="ribbonOne" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor={GOLD} stopOpacity="0.95" />
            <stop offset="100%" stopColor={GOLD} stopOpacity="0.8" />
          </linearGradient>
          <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill={GOLD} />
          </marker>
          <marker id="arrowRose" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill={ROSE} />
          </marker>
        </defs>

        {/* ---------------- left: layered ---------------- */}
        <rect x="0" y="0" width="500" height="430" rx="16" fill="#0C122B" stroke="rgba(201,168,106,0.25)" />
        <text x="28" y="44" fill={GOLD} fontSize="17" fontWeight="700">多重下請け</text>
        <text x="28" y="66" fill={MUTED} fontSize="11">層ごとに、金額・情報・時間が減る</text>

        {/* layer labels */}
        <text x="52" y="92" fill={PAPER} fontSize="10">元請け</text>
        <text x="182" y="92" fill={PAPER} fontSize="10">二次請け</text>
        <text x="292" y="92" fill={PAPER} fontSize="10">三次請け</text>
        <text x="392" y="92" fill={PAPER} fontSize="10">実装</text>

        {/* stepped ribbon */}
        <polygon
          points="28,100 470,100 470,124 380,124 380,138 280,138 280,155 170,155 170,175 28,175"
          fill="url(#ribbonMulti)"
        />
        {/* step loss markers */}
        <g fill={ROSE} fontSize="9">
          <text x="176" y="118">-20%</text>
          <text x="286" y="132">-15%</text>
          <text x="386" y="146">-13%</text>
        </g>
        <text x="300" y="196" fill={ROSE} fontSize="11" fontWeight="700">実装に届く: 45%</text>

        {/* timeline */}
        <text x="28" y="232" fill={MUTED} fontSize="10">期間</text>
        <rect x="28" y="240" width="110" height="9" fill={GOLD} opacity="0.25" />
        <rect x="138" y="240" width="80" height="9" fill={GOLD} opacity="0.35" />
        <rect x="218" y="240" width="90" height="9" fill={GOLD} opacity="0.45" />
        <rect x="308" y="240" width="162" height="9" fill={GOLD} opacity="0.65" />
        <g fill={MUTED} fontSize="9">
          <text x="34" y="266">見積</text>
          <text x="146" y="266">承認</text>
          <text x="224" y="266">再委託</text>
          <text x="322" y="266">実装</text>
        </g>
        <text x="380" y="266" fill={PAPER} fontSize="10" fontWeight="700">6〜10週間</text>

        {/* change loop */}
        <path d="M470 306 C470 350 28 350 28 306" fill="none" stroke={ROSE} strokeWidth="1.5" strokeDasharray="4 4" markerEnd="url(#arrowRose)" />
        <text x="150" y="372" fill={ROSE} fontSize="11" fontWeight="700">変更1回の往復: 2〜6週間</text>
        <text x="28" y="404" fill={MUTED} fontSize="10">待ち時間と翻訳が、工程に埋め込まれる</text>

        {/* ---------------- right: one owner ---------------- */}
        <rect x="540" y="0" width="500" height="430" rx="16" fill="#0C122B" stroke="rgba(201,168,106,0.45)" />
        <text x="568" y="44" fill={GOLD} fontSize="17" fontWeight="700">Neutron（一人）</text>
        <text x="568" y="66" fill={MUTED} fontSize="11">層がない。翻訳も待ちもない。</text>

        <text x="576" y="92" fill={PAPER} fontSize="10">発注者</text>
        <text x="948" y="92" fill={PAPER} fontSize="10">実装</text>

        {/* uniform ribbon */}
        <polygon points="568,100 1012,100 1012,175 568,175" fill="url(#ribbonOne)" />
        <text x="748" y="196" fill={PAPER} fontSize="11" fontWeight="700">実装に 100%</text>

        {/* direct exchange arrow */}
        <line x1="568" y1="228" x2="1012" y2="228" stroke={GOLD} strokeWidth="2" markerEnd="url(#arrow)" markerStart="url(#arrow)" />
        <text x="700" y="220" fill={PAPER} fontSize="10">直接のやり取り</text>

        {/* timeline */}
        <text x="568" y="256" fill={MUTED} fontSize="10">期間</text>
        <rect x="568" y="264" width="444" height="9" fill={GOLD} opacity="0.7" />
        <text x="568" y="290" fill={PAPER} fontSize="10" fontWeight="700">最初の動く形: 2週間</text>

        {/* change loop short */}
        <path d="M1012 318 C1012 344 940 344 940 318" fill="none" stroke={GOLD} strokeWidth="1.5" />
        <text x="690" y="360" fill={GOLD} fontSize="11" fontWeight="700">変更は同じ週に反映</text>
        <text x="568" y="404" fill={MUTED} fontSize="10">管理費・再委託費が乗らない分、時間と品質に回せる</text>
      </svg>
    </div>
  );
}
