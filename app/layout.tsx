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
  title: "Lazka | Bouw, renovatie en elektrotechniek in Drunen",
  description: "Concept voor de website van Lazka, bouw, renovatie en elektrotechniek in één team uit Drunen.",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#1a1c1e",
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
      </body>
    </html>
  );
}
