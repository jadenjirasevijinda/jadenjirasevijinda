import type { Metadata, Viewport } from "next";
import type { CSSProperties, ReactNode } from "react";
import { fullName, identity, publicCardUrl } from "@/content/identity";
import { homepageUrl, palette } from "@/lib/site";
import "./globals.css";

const previewHost = process.env.VERCEL_URL;
const cardUrl = homepageUrl ?? new URL(publicCardUrl);
const title = `${fullName} — GEA President · Pillars of Tech VP`;

export const metadata: Metadata = {
  metadataBase: homepageUrl ?? new URL(previewHost ? `https://${previewHost}` : publicCardUrl),
  title,
  description: identity.description,
  alternates: { canonical: cardUrl },
  openGraph: {
    type: "website",
    title,
    description: identity.description,
    url: cardUrl,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: identity.description,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: fullName }],
  },
};

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: palette.forest,
  viewportFit: "cover",
};

const theme = {
  "--forest": palette.forest,
  "--onyx": palette.onyx,
  "--white": palette.white,
  "--gold": palette.gold,
} as CSSProperties;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" style={theme}>
      <body>{children}</body>
    </html>
  );
}
