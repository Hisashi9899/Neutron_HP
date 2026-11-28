const GOLD = "#C9A86A";
const PAPER = "#E7EAF3";
const MUTED = "#8B96B0";
const ROSE = "#E08A8A";
const DARK = "#0C122B";

const BAR_X = 118;
const FULL = 324;
const BUDGET = [100, 75, 58, 45];
const OPACITY = [0.9, 0.72, 0.56, 0.42];

type Locale = "ja" | "en";

type Strings = {
  multiTitle: string;
  multiSub: string;
  layers: string[];
  caption: string;
  period: string;
  phases: string[];
  duration: string;
  change: string;
  changeNote: string;
  oneTitle: string;
  oneSub: string;
  oneBar: string;
  oneArrow: string;
  oneFirst: string;
  oneChange: string;
  bullets: string[];
  oneNote: string;
};

const STRINGS: Record<Locale, Strings> = {
  ja: {
    multiTitle: "多重下請け",
    multiSub: "同じ予算が、層ごとに削られていく",
    layers: ["発注者", "元請け", "二次請け", "実装"],
    caption: "減った分は、管理費・利益・再委託費へ。",
    period: "期間",
    phases: ["見積", "承認", "再委託", "実装"],
    duration: "6〜10週間",
    change: "変更1回の往復: 2〜6週間",
    changeNote: "待ち時間と、言い換えが工程に埋め込まれる",
    oneTitle: "Neutron（一人）",
    oneSub: "層がない。翻訳も待ちもない。",
    oneBar: "実装に 100%",
    oneArrow: "直接のやり取り（営業もPMもいない）",
    oneFirst: "最初の動く形: 2週間",
    oneChange: "変更は同じ週に反映",
    bullets: ["管理費・再委託費が乗らない", "現場の言葉が、そのまま要件になる", "判断と実装が、同じ人にある"],
    oneNote: "空いた分は、時間と品質に回る",
  },
  en: {
    multiTitle: "Layered subcontracting",
    multiSub: "The same budget is cut at every layer",
    layers: ["Client", "Prime", "Sub #2", "Build"],
    caption: "The cut goes to management, margin and re-subcontracting.",
    period: "Timeline",
    phases: ["Quote", "Approval", "Re-sub", "Build"],
    duration: "6-10 weeks",
    change: "One change, round trip: 2-6 weeks",
    changeNote: "Waiting and translation are built into the process",
    oneTitle: "Neutron (one owner)",
    oneSub: "No layers. No translation, no waiting.",
    oneBar: "100% reaches the build",
    oneArrow: "Direct exchange (no sales, no PM)",
    oneFirst: "First working slice: 2 weeks",
    oneChange: "Changes land the same week",
    bullets: [
      "No management or re-subcontracting fees",
      "The clinic's words become the requirement",
      "The same person decides and builds",
    ],
    oneNote: "What is saved goes into time and quality.",
  },
};

function MultiCard({ t }: { t: Strings }) {
  return (
    <div className="rounded-2xl border border-gold/25 bg-ink/60 p-5">
      <p className="text-sm font-bold text-gold">{t.multiTitle}</p>
      <p className="mt-1 text-[11px] text-paper/45">{t.multiSub}</p>

      <div className="mt-5 space-y-3">
        {BUDGET.map((pct, i) => (
          <div key={t.layers[i]} className="grid grid-cols-[68px_1fr_36px] items-center gap-2">
            <span className="text-[11px] text-paper/70">{t.layers[i]}</span>
            <div className="h-3.5 overflow-hidden rounded-sm border border-gold/20">
              <div
                className="h-full bg-gold"
                style={{ width: `${pct}%`, opacity: OPACITY[i] }}
              />
            </div>
            <span className="text-right text-[11px] font-bold text-paper/85">{pct}%</span>
          </div>
        ))}
      </div>

      <p className="mt-5 text-[12px] font-bold text-gold">{t.caption}</p>

      <div className="mt-5 border-t border-gold/10 pt-4">
        <p className="text-[10px] text-paper/40">{t.period}</p>
        <p className="mt-1 text-[11px] text-paper/70">{t.phases.join(" → ")}</p>
        <p className="mt-1 text-[11px] font-bold text-paper/85">{t.duration}</p>
      </div>

      <div className="mt-4 border-t border-gold/10 pt-4">
        <p className="text-[11px] font-bold text-rose-300/80">{t.change}</p>
        <p className="mt-1 text-[10px] leading-relaxed text-paper/40">{t.changeNote}</p>
      </div>
    </div>
  );
}

function OneCard({ t, locale }: { t: Strings; locale: Locale }) {
  const bullet = locale === "ja" ? "・" : "•";
  return (
    <div className="rounded-2xl border border-gold/45 bg-ink/60 p-5">
      <p className="text-sm font-bold text-gold">{t.oneTitle}</p>
      <p className="mt-1 text-[11px] text-paper/45">{t.oneSub}</p>

      <div className="mt-5 flex h-7 items-center justify-center rounded-sm bg-gold/85">
        <span className="text-[11px] font-bold text-deep">{t.oneBar}</span>
      </div>

      <p className="mt-4 text-center text-[11px]">
        <span className="text-paper/80">{t.layers[0]}</span>
        <span className="mx-2 text-gold">⇄</span>
        <span className="text-paper/80">{t.layers[3]}</span>
      </p>
      <p className="mt-1 text-center text-[10px] text-paper/40">{t.oneArrow}</p>

      <div className="mt-4 border-t border-gold/10 pt-4">
        <p className="text-[10px] text-paper/40">{t.period}</p>
        <p className="mt-1 text-[11px] font-bold text-paper/85">{t.oneFirst}</p>
      </div>

      <p className="mt-4 text-[11px] font-bold text-gold">{t.oneChange}</p>
      <ul className="mt-3 space-y-1.5 text-[11px] leading-relaxed text-paper/70">
        {t.bullets.map((b) => (
          <li key={b} className="flex gap-2">
            <span className="text-gold/60">{bullet}</span>
            <span>{b}</span>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-[10px] text-paper/40">{t.oneNote}</p>
    </div>
  );
}

function SvgDiagram({ t, locale }: { t: Strings; locale: Locale }) {
  return (
    <svg
      viewBox="0 0 1040 420"
      className="h-auto w-full"
      role="img"
      aria-label={
        locale === "ja"
          ? "多重下請けでは予算・情報・時間が層ごとに失われ、一人請負では直接つながることを示した図"
          : "Diagram: layered subcontracting loses budget, information and time at each layer, while one owner connects directly"
      }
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
      <text x="28" y="44" fill={GOLD} fontSize="17" fontWeight="700">{t.multiTitle}</text>
      <text x="28" y="66" fill={MUTED} fontSize="11">{t.multiSub}</text>

      {BUDGET.map((pct, i) => {
        const y = 92 + i * 36;
        const len = Math.round((FULL * pct) / 100);
        return (
          <g key={t.layers[i]}>
            <text x="28" y={y + 13} fill={PAPER} fontSize="10">{t.layers[i]}</text>
            <rect x={BAR_X} y={y} width={FULL} height="18" rx="3" fill="none" stroke="rgba(201,168,106,0.14)" />
            <rect x={BAR_X} y={y} width={len} height="18" rx="3" fill={GOLD} opacity={OPACITY[i]} />
            <text x={BAR_X + len + 8} y={y + 13} fill={PAPER} fontSize="11" fontWeight="700">
              {pct}%
            </text>
          </g>
        );
      })}

      <text x="28" y="252" fill={GOLD} fontSize="12" fontWeight="700">{t.caption}</text>

      <line x1="28" y1="270" x2="470" y2="270" stroke="rgba(201,168,106,0.14)" />

      <text x="28" y="292" fill={MUTED} fontSize="10">{t.period}</text>
      <rect x="28" y="300" width="110" height="10" fill={GOLD} opacity="0.28" />
      <rect x="138" y="300" width="85" height="10" fill={GOLD} opacity="0.42" />
      <rect x="223" y="300" width="95" height="10" fill={GOLD} opacity="0.58" />
      <rect x="318" y="300" width="152" height="10" fill={GOLD} opacity="0.78" />
      <g fill={MUTED} fontSize="9">
        <text x="30" y="326">{t.phases[0]}</text>
        <text x="141" y="326">{t.phases[1]}</text>
        <text x="226" y="326">{t.phases[2]}</text>
        <text x="321" y="326">{t.phases[3]}</text>
      </g>
      <text x="470" y="326" textAnchor="end" fill={PAPER} fontSize="10" fontWeight="700">{t.duration}</text>

      <path d="M470 352 C470 382 28 382 28 352" fill="none" stroke={ROSE} strokeWidth="1.5" strokeDasharray="4 4" markerEnd="url(#arrowRose)" />
      <text x="28" y="400" fill={ROSE} fontSize="11" fontWeight="700">{t.change}</text>
      <text x="28" y="415" fill={MUTED} fontSize="9">{t.changeNote}</text>

      {/* ---------------- right: one owner ---------------- */}
      <rect x="540" y="0" width="500" height="420" rx="16" fill={DARK} stroke="rgba(201,168,106,0.45)" />
      <text x="568" y="44" fill={GOLD} fontSize="17" fontWeight="700">{t.oneTitle}</text>
      <text x="568" y="66" fill={MUTED} fontSize="11">{t.oneSub}</text>

      <rect x="568" y="92" width="444" height="20" rx="3" fill={GOLD} opacity="0.85" />
      <text x="790" y="106" textAnchor="middle" fill={DARK} fontSize="11" fontWeight="700">{t.oneBar}</text>

      <line x1="568" y1="152" x2="1012" y2="152" stroke={GOLD} strokeWidth="2" markerEnd="url(#arrow)" markerStart="url(#arrow)" />
      <text x="790" y="144" textAnchor="middle" fill={PAPER} fontSize="10">{t.oneArrow}</text>

      <text x="568" y="186" fill={MUTED} fontSize="10">{t.period}</text>
      <rect x="568" y="194" width="444" height="10" fill={GOLD} opacity="0.78" />
      <text x="568" y="222" fill={PAPER} fontSize="11" fontWeight="700">{t.oneFirst}</text>

      <text x="568" y="266" fill={GOLD} fontSize="11" fontWeight="700">{t.oneChange}</text>

      <g fill={PAPER} fontSize="11">
        {t.bullets.map((b, i) => (
          <text key={b} x="568" y={306 + i * 24}>{locale === "ja" ? "・" : "• "}{b}</text>
        ))}
      </g>
      <text x="568" y="392" fill={MUTED} fontSize="10">{t.oneNote}</text>
    </svg>
  );
}

export default function StructureDiagram({ locale = "ja" }: { locale?: Locale }) {
  const t = STRINGS[locale];

  return (
    <>
      <div className="grid gap-4 md:grid-cols-2 lg:hidden">
        <MultiCard t={t} />
        <OneCard t={t} locale={locale} />
      </div>
      <div className="hidden lg:block">
        <SvgDiagram t={t} locale={locale} />
      </div>
    </>
  );
}
