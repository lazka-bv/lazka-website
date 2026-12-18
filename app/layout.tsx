import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import { ActionBar } from "@/components/ActionBar";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { services } from "@/lib/content";
import { site } from "@/lib/site";
import "./globals.css";

// One family, used across its width axis: wide for headings, normal for text,
// narrow for the labels on the dimension lines. Downloaded at build time and
// served from lazka.nl itself, so visitors never connect to Google.
const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo", display: "swap" });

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
    title: "Lazka | Bouw, renovatie en elektrotechniek in één team",
    description: site.description,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Lazka: bouw, renovatie en elektrotechniek in één team, uit Drunen" }],
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

const org = {
  "@context": "https://schema.org",
  "@type": "GeneralContractor",
  "@id": `${site.url}/#lazka`,
  name: site.name,
  url: site.url,
  email: site.email,
  telephone: site.phone,
  logo: `${site.url}/icon.svg`,
  image: `${site.url}/og.png`,
  slogan: "We are builders.",
  address: {
    "@type": "PostalAddress",
    streetAddress: site.street,
    postalCode: site.postalCode,
    addressLocality: site.city,
    addressCountry: "NL",
  },
  areaServed: site.towns.map((name) => ({ "@type": "City", name })),
  knowsAbout: services.map((s) => s.title),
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
    <html lang="nl" className={archivo.variable}>
      <body>
        <Header />
        <main id="inhoud">{children}</main>
        <Footer />
        <ActionBar />
        <JsonLd data={org} />
      </body>
    </html>
  );
}
