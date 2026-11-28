import type { Metadata } from "next";

const TITLE = "ソフトウェア開発の受託 | Neutron";
const DESCRIPTION =
  "企画・設計・実装・インフラ・CI/CDまで、一人で完結するフルスペクトラムエンジニアによる受託開発。医療・ヘルスケア、金融・取引、AI評価など、規制と例外の多い領域が得意です。";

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
  areaServed: "Worldwide",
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
