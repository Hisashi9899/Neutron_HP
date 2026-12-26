import type { Metadata } from "next";

const TITLE = "一般ユーザー向けソフトウェア開発事業 | Neutron";
const DESCRIPTION =
  "Neutronの一般ユーザー向けソフトウェア開発事業。看護師10年の現場知見とフルスペクトラムエンジニアの技術で、暮らしの意思決定を変えるプロダクトを企画・設計・開発・運用まで一貫して届けます。第一弾は多変数QOL最適化に基づく住まい・エリア意思決定支援アプリ「CoCo-syo!」。";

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

const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "CoCo-syo!（ココっしょ！）",
  applicationCategory: "LifestyleApplication",
  operatingSystem: "Web",
  url: "https://mugen-app.click/",
  description:
    "多変数QOL最適化に基づく住まい・エリア意思決定支援アプリ。通勤、家賃、医療、買い物、散歩環境、ペット条件などを重み付けし、決定論的エンジンで候補の街・駅と理由を提示します。",
  publisher: {
    "@type": "Organization",
    name: "Neutron",
    url: "https://neutron-hp.vercel.app/",
  },
  featureList: [
    "多変数条件の重み付きスコアリング",
    "パレートフロントと感度分析",
    "スコア内訳・強み・弱みの解説",
    "辞書＋LLMによるプロンプト検索",
    "物件ピン・ペット条件・LINE共有",
  ],
};

export default function ProductsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }}
      />
      {children}
    </>
  );
}
