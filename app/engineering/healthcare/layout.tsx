import type { Metadata } from "next";

const TITLE = "医療・ヘルスケアのソフトウェア開発 | Neutron";
const DESCRIPTION =
  "看護師10年の現場経験を持つフルスペクトラムエンジニアが、医療・ヘルスケアのプロダクトを一人で開発。予約・受付、シフト・勤務管理、記録・連携、AI評価まで。制約・例外・監査証跡を前提に設計します。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Neutron",
    type: "website",
    locale: "ja_JP",
  },
  twitter: { card: "summary", title: TITLE, description: DESCRIPTION },
  robots: { index: true, follow: true },
};

export default function HealthcareLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
