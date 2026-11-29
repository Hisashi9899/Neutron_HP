type Row = {
  layer: string;
  role: string;
  text: string;
  lost: string | null;
  verdict: string | null;
};

type Locale = "ja" | "en";

const STRINGS: Record<
  Locale,
  {
    title: string;
    badge: string;
    lostLabel: string;
    rows: Row[];
    neutronLabel: string;
    neutronText: string;
    neutronNote: string;
    note: string;
  }
> = {
  ja: {
    title: "要件は、層を降りるほど短くなる",
    badge: "よくある例",
    lostLabel: "失われる:",
    rows: [
      {
        layer: "現場",
        role: "看護師・管理者",
        text: "夜勤明けの職員は、翌日の日勤に入れないでほしい。急な欠勤のときは、管理者が代理で入れて、あとから理由を残せるように。",
        lost: null,
        verdict: null,
      },
      {
        layer: "元請け",
        role: "営業・PM",
        text: "夜勤明けの翌日は、日勤を割り当てない。",
        lost: "「急な欠勤の代理入力」と「理由の記録」が落ちる",
        verdict: null,
      },
      {
        layer: "二次請け",
        role: "設計",
        text: "連続勤務の制約を追加する。",
        lost: "「夜勤明け」の定義（何時間を空けるか）が落ちる",
        verdict: null,
      },
      {
        layer: "三次請け",
        role: "実装",
        text: "フラグON。",
        lost: "誰が、どの条件で、なぜ、が落ちる",
        verdict: "現場「これじゃない」",
      },
    ],
    neutronLabel: "NEUTRON の場合",
    neutronText:
      "「夜勤明けの職員は、翌日の日勤に入れないでほしい。急な欠勤のときは、管理者が代理で入れて、あとから理由を残せるように。」",
    neutronNote:
      "この一文が、そのまま要件になり、そのまま実装になります。間に言い換える人がいないため、例外も理由も落ちません。",
    note: "※ 層の数と落ち方は例です。実際の工程・契約により異なります。",
  },
  en: {
    title: "Requirements shrink as they go down the layers",
    badge: "A common example",
    lostLabel: "Lost:",
    rows: [
      {
        layer: "On the floor",
        role: "Nurses, managers",
        text: "Nurses coming off a night shift should not be put on the next day shift. If someone calls in sick, a manager should be able to cover it and record the reason.",
        lost: null,
        verdict: null,
      },
      {
        layer: "Prime",
        role: "Sales and PM",
        text: "Do not assign a day shift the day after a night shift.",
        lost: "“Cover a sudden absence” and “record the reason” are dropped",
        verdict: null,
      },
      {
        layer: "Sub #2",
        role: "Design",
        text: "Add a consecutive-shift constraint.",
        lost: "The definition of “after a night shift” (how many hours) is dropped",
        verdict: null,
      },
      {
        layer: "Sub #3",
        role: "Implementation",
        text: "Flag on.",
        lost: "Who, under what condition, and why are dropped",
        verdict: "On the floor: “That's not what we meant.”",
      },
    ],
    neutronLabel: "WITH NEUTRON",
    neutronText:
      "“Nurses coming off a night shift should not be put on the next day shift. If someone calls in sick, a manager should be able to cover it and record the reason.”",
    neutronNote:
      "That sentence becomes the requirement, and then the implementation. Nobody rewords it in between, so the exceptions and the reasons survive.",
    note: "The number of layers and where things are lost are examples. Real projects vary with contract and process.",
  },
};

export default function RequirementDrift({ locale = "ja" }: { locale?: Locale }) {
  const t = STRINGS[locale];

  return (
    <div className="rounded-2xl border border-gold/20 bg-card/40 p-5 md:p-7">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="text-sm font-bold text-gold">{t.title}</p>
        <span className="text-[10px] tracking-phi text-paper/40">{t.badge}</span>
      </div>

      <ol className="mt-5 space-y-0">
        {t.rows.map((l, i) => (
          <li key={l.layer}>
            <div className="flex flex-col gap-2 md:flex-row md:items-start md:gap-5">
              <div className="flex shrink-0 items-baseline gap-2 md:w-40 md:flex-col md:gap-0.5">
                <span className="text-xs font-bold text-paper/85">{l.layer}</span>
                <span className="text-[10px] text-paper/40">{l.role}</span>
              </div>
              <div className="min-w-0 flex-1">
                <div
                  className={`rounded-xl border px-4 py-3 text-sm leading-relaxed ${
                    i === 0
                      ? "border-gold/40 bg-gold/[0.07] text-paper/90"
                      : i === t.rows.length - 1
                        ? "border-rose-400/30 bg-rose-400/[0.04] text-paper/55"
                        : "border-gold/15 bg-white/[0.02] text-paper/65"
                  }`}
                >
                  <span className={i === 0 ? "" : i === t.rows.length - 1 ? "text-paper/40" : ""}>
                    {l.text}
                  </span>
                </div>

                {l.lost && (
                  <p className="mt-2 flex items-start gap-2 pl-1 text-[11px] leading-relaxed text-rose-300/80">
                    <span aria-hidden="true" className="mt-[2px] shrink-0">▲</span>
                    <span>{t.lostLabel} {l.lost}</span>
                  </p>
                )}

                {l.verdict && (
                  <p className="mt-3 inline-block rounded-md border border-rose-400/30 bg-rose-400/[0.06] px-3 py-1.5 text-xs font-bold text-rose-300">
                    {l.verdict}
                  </p>
                )}
              </div>
            </div>

            {i < t.rows.length - 1 && (
              <div className="py-1.5 pl-[6px] md:pl-[186px]" aria-hidden="true">
                <svg width="14" height="18" viewBox="0 0 14 18" fill="none">
                  <path
                    d="M7 0v11M3 8.5L7 13l4-4.5"
                    stroke="#35D0E0"
                    strokeOpacity="0.55"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            )}
          </li>
        ))}
      </ol>

      <div className="mt-6 rounded-xl border border-gold/35 bg-gradient-to-b from-deep2 to-ink p-5">
        <p className="text-xs font-bold tracking-phi text-gold">{t.neutronLabel}</p>
        <p className="mt-3 text-sm leading-relaxed text-paper/85">{t.neutronText}</p>
        <p className="mt-2 text-[12px] leading-relaxed text-paper/55">{t.neutronNote}</p>
      </div>

      <p className="mt-4 text-[11px] leading-relaxed text-paper/40">{t.note}</p>
    </div>
  );
}
