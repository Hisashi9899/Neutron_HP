import NeutronGlyph from "./NeutronGlyph";

// Neutronブランドロゴ:
// 「Neutron」の文字そのものが中性子星 — 2つ目の "o" を中性子星グリフに置換。
// ヘッダーとヒーローの核で、同じグリフを共有する。
export default function NeutronLogo({
  size = 320,
  tone = "gold",
  tagline = true,
}: {
  size?: number;
  tone?: "gold" | "emerald" | "mono";
  tagline?: boolean;
}) {
  const main = tone === "emerald" ? "#10B981" : tone === "mono" ? "#E8EFF8" : "#35D0E0";
  const sub = tone === "mono" ? "#E8EFF8" : "#E8EFF8";
  const h = tagline ? 150 : 110;
  return (
    <svg viewBox={`0 0 360 ${h}`} width={size} height={(size * h) / 360} className="h-auto max-w-full" role="img" aria-label="Neutron logo">
      {/* oを中心とする立体パルサー線（文字の背後に配置） */}
      <g transform="translate(240,60)" fill="none">
        <circle r="46" stroke="#E8EFF8" strokeWidth="0.9" opacity=".55" />
        <circle r="54" stroke="#E8EFF8" strokeWidth="0.7" opacity=".3" />
        <ellipse rx="72" ry="15" stroke={main} strokeWidth="1" opacity=".55" transform="rotate(-12)" />
        <ellipse rx="72" ry="15" stroke={main} strokeWidth="0.8" opacity=".3" transform="rotate(12)" />
        <ellipse rx="58" ry="11" stroke={main} strokeWidth="0.7" opacity=".35" transform="rotate(-12)" />
      </g>
      {/* 左: Neutr */}
      <text x="205" y="76" textAnchor="end" fill={sub} fontSize="48" fontWeight="500" letterSpacing="6" textLength="150" lengthAdjust="spacing" fontFamily="'Cormorant Garamond',Georgia,'Times New Roman',serif">Neutr</text>
      {/* 中: 中性子星の "o"（ヘッダーとヒーローで共通） */}
      <g transform="translate(240,60)">
        <NeutronGlyph color={main} id="logo-glyph" />
      </g>
      {/* 右: n */}
      <text x="275" y="76" textAnchor="start" fill={sub} fontSize="48" fontWeight="500" letterSpacing="6" textLength="30" lengthAdjust="spacing" fontFamily="'Cormorant Garamond',Georgia,'Times New Roman',serif">n</text>
      {tagline && (
        <text x="180" y="120" textAnchor="middle" fill={main} fontSize="11" letterSpacing="5">DENSITY × TRUTH × BEAUTY</text>
      )}
    </svg>
  );
}
