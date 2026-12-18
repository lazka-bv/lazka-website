import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import { Foot } from "@/components/Foot";
import { Top } from "@/components/Top";
import { site } from "@/lib/site";
import "./globals.css";

// Archivo, as on lazka.nl, with a slightly wider cut for headings.
const grotesk = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-grotesk", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Lazka | Bouw, renovatie en elektrotechniek in Drunen",
    template: "%s | Lazka",
  },
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "nl_NL",
    url: site.url,
    siteName: "Lazka",
    title: "Lazka | Bouw, renovatie en elektrotechniek",
    description: site.description,
    images: [{ url: "/images/grotestraat-133-impressie.webp", width: 1920, height: 1546, alt: "Impressie van Grotestraat 133 in Drunen" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#1a1c1e",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "GeneralContractor",
  name: site.name,
  url: site.url,
  email: site.email,
  telephone: site.phone,
  logo: `${site.url}/icon.svg`,
  image: `${site.url}/images/grotestraat-133-impressie.webp`,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.street,
    postalCode: site.postalCode,
    addressLocality: site.city,
    addressCountry: "NL",
  },
  areaServed: site.towns.map((name) => ({ "@type": "City", name })),
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "07:30",
      closes: "17:00",
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nl" className={`${grotesk.variable}`}>
      <body>
        <a className="skip" href="#inhoud">
          Naar de inhoud
        </a>
        <Top />
        {children}
        <Foot />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
