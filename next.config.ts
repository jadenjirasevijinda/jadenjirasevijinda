import type { NextConfig } from "next";

const formerPages = [
  "index", "about", "admin", "archives", "changelog", "contact", "equipment",
  "gallery", "now", "photos", "projects", "resources", "tutorials",
];

const config: NextConfig = {
  agentRules: false,
  devIndicators: false,
  poweredByHeader: false,
  async redirects() {
    const sources = [
      ...formerPages.flatMap(page => [`/${page}`, `/${page}.html`]),
      "/build-log/:path*",
      "/experience/:path*",
      "/lab/:path*",
    ];

    return sources.map(source => ({ source, destination: "/", permanent: true }));
  },
};

export default config;
