export default function LangSwitch({
  current,
  ja,
  en,
}: {
  current: "ja" | "en";
  ja: string;
  en: string;
}) {
  const base = "px-2.5 py-1 transition";
  return (
    <div
      className="flex shrink-0 items-center overflow-hidden rounded-md border border-gold/30 text-[11px] font-bold"
      aria-label="Language"
    >
      <a
        href={ja}
        aria-current={current === "ja" ? "true" : undefined}
        className={`${base} ${current === "ja" ? "bg-gold text-deep" : "text-paper/50 hover:text-gold"}`}
      >
        JA
      </a>
      <a
        href={en}
        aria-current={current === "en" ? "true" : undefined}
        className={`${base} border-l border-gold/20 ${current === "en" ? "bg-gold text-deep" : "text-paper/50 hover:text-gold"}`}
      >
        EN
      </a>
    </div>
  );
}
