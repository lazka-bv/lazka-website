import type { NextConfig } from "next";

// Old lazka.nl pages point to the matching section of the new homepage,
// so links from Google and elsewhere keep working.
const oldPages: Record<string, string> = {
  "/projecten": "/#projecten",
  "/projecten/:slug*": "/#projecten",
  "/diensten": "/#diensten",
  "/diensten/:slug*": "/#diensten",
  "/werkwijze": "/#werkwijze",
  "/over-ons": "/#over",
};

const config: NextConfig = {
  poweredByHeader: false,
  async redirects() {
    return Object.entries(oldPages).map(([source, destination]) => ({
      source,
      destination,
      permanent: true,
    }));
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default config;
