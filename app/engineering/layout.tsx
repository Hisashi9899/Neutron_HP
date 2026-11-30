import type { Metadata } from "next";

const TITLE = "医療・介護・ヘルスケアのソフトウェア開発 | Neutron";
const DESCRIPTION =
  "医療・介護の現場に伺い、業務フロー、スタッフの声、経営の予算と管理まで聞いたうえで、その現場のためだけに作る伴走型・完全オーダーメイド開発。医療機関だけでなく、医療SaaS・ヘルスケアベンダーの開発も。看護師10年のフルスペクトラムエンジニアが設計から運用まで担当します。東京拠点・全国対応。";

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
  "@type": "ProfessionalService",
  name: "Neutron",
  description: DESCRIPTION,
  areaServed: { "@type": "Country", name: "Japan" },
  knowsLanguage: ["ja", "en"],
  founder: {
    "@type": "Person",
    name: "青木 常",
    alternateName: "Hisashi Aoki",
    jobTitle: "Full-Spectrum Product Engineer",
    url: "https://contra.com/neutron_d0wbklm2/work",
    knowsAbout: [
      "Full-stack development",
      "Next.js",
      "TypeScript",
      "Go",
      "Python",
      "PostgreSQL",
      "CI/CD",
      "Healthcare software",
      "AI evaluation",
    ],
  },
};

export default function EngineeringLayout({ children }: { children: React.ReactNode }) {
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
