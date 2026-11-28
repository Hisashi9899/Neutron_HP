import type { Metadata } from "next";

const TITLE = "Software engineering services | Neutron";
const DESCRIPTION =
  "Full-spectrum product engineering from one owner: architecture, frontend, backend, infrastructure, CI/CD and operations. Regulated, audit-heavy products: healthcare, financial systems, AI evaluation. Based in Tokyo, contract, 20-30 hours per week.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Neutron",
    type: "website",
    locale: "en_US",
  },
  twitter: { card: "summary", title: TITLE, description: DESCRIPTION },
  robots: { index: true, follow: true },
};

export default function EngineeringEnLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
