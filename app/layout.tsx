import type { Metadata, Viewport } from "next";
import { Archivo, Newsreader } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

// Archivo, as on lazka.nl, at very different sizes and widths; a book serif
// only for the definitions, as in a dictionary.
const grotesk = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-grotesk", display: "swap" });
const serif = Newsreader({ subsets: ["latin"], variable: "--font-serif", display: "swap", style: ["normal"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "Lazka | Verbouwen is een ervaring",
  description: "Concept voor de website van Lazka, bouw, renovatie en elektrotechniek in één team uit Drunen.",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nl" className={`${grotesk.variable} ${serif.variable}`}>
      <body>
        <a className="skip" href="#inhoud">
          Naar de inhoud
        </a>
        {children}
      </body>
    </html>
  );
}
