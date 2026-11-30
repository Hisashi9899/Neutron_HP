import type { Metadata } from "next";

const TITLE = "Healthcare software engineering | Neutron";
const DESCRIPTION =
  "Healthcare software, built on site in Japan. On-site discovery, a two-week test version, production, and the operation after launch. Ten years as a nurse, one full-spectrum engineer. Tokyo (JST), contract, nationwide.";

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
