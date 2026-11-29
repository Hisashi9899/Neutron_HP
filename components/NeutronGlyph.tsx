// 中性子星の「o」グリフ。ヘッダーロゴとヒーローの核で同一の形を使う。
export default function NeutronGlyph({
  color = "#35D0E0",
  id = "neutron",
}: {
  color?: string;
  id?: string;
}) {
  const coreId = `${id}-core`;
  return (
    <g>
      <defs>
        <radialGradient id={coreId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="45%" stopColor={color} />
          <stop offset="100%" stopColor={color} stopOpacity={0} />
        </radialGradient>
      </defs>
      <circle r="27" fill="none" stroke={color} strokeWidth="1.6" opacity=".95" />
      <circle r="17" fill="none" stroke={color} strokeWidth="1" opacity=".55" />
      <circle r="13" fill={`url(#${coreId})`} opacity=".95" />
      <path
        d="M0 0 m0 -1.5 a1.5 1.5 0 0 1 1.5 1.5 a2.6 2.6 0 0 1 -2.6 2.6 a4.4 4.4 0 0 1 -4.4 -4.4 a7.4 7.4 0 0 1 7.4 -7.4 a12 12 0 0 1 12 12"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="1.3"
      />
      <path d="M-40 0 Q-14 -12 0 -12 Q14 -12 40 0" fill="none" stroke={color} strokeWidth="1" opacity=".8" />
      <path d="M-40 0 Q-14 12 0 12 Q14 12 40 0" fill="none" stroke={color} strokeWidth="1" opacity=".8" />
      <path d="M-34 0 Q-14 -6 0 -6 Q14 -6 34 0" fill="none" stroke={color} strokeWidth=".8" opacity=".45" />
      <path d="M-34 0 Q-14 6 0 6 Q14 6 34 0" fill="none" stroke={color} strokeWidth=".8" opacity=".45" />
    </g>
  );
}
