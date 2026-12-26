import type { Metadata } from "next";
import { Cormorant_Garamond, Great_Vibes } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600"],
  display: "swap",
  variable: "--font-cormorant",
});

const script = Great_Vibes({
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
  variable: "--font-script",
});

const TITLE = "Neutron — 医療・介護の伴走型オーダーメイド開発";
const DESCRIPTION =
  "看護師10年のフルスペクトラムエンジニアによる、伴走型・完全オーダーメイドのソフトウェア開発。医療・介護の現場に伺い、業務フロー、スタッフの声、経営の予算と管理まで聞いたうえで、その現場のためだけの形に作ります。東京拠点・全国対応。一般ユーザー向けの自社プロダクトとして、多変数条件から住まいの最適解を導く「CoCo-syo!」を企画・開発・運用しています。";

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

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body className={`${cormorant.variable} ${script.variable}`}>{children}</body>
    </html>
  );
}
