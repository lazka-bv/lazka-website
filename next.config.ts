import type { NextConfig } from "next";

// The site is exported as plain HTML, CSS and images (`out/`), so any static host can serve it.
// Redirects from the old lazka.nl pages and the security headers live in
// public/_redirects and public/_headers (Cloudflare Pages format).
const config: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  poweredByHeader: false,
};

export default config;
