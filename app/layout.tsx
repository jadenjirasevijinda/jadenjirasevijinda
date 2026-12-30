import type { Metadata, Viewport } from "next";
import type { CSSProperties, ReactNode } from "react";
import { cardCopy } from "@/content/card-language";
import { fullName, publicCardUrl } from "@/content/identity";
import { homepageUrl, palette } from "@/lib/site";
import "./globals.css";

const previewHost = process.env.VERCEL_URL;
const cardUrl = homepageUrl ?? new URL(publicCardUrl);

export const metadata: Metadata = {
  metadataBase: homepageUrl ?? new URL(previewHost ? `https://${previewHost}` : publicCardUrl),
  title: fullName,
  description: cardCopy.en.role,
  alternates: { canonical: cardUrl },
  openGraph: {
    type: "website",
    title: fullName,
    description: cardCopy.en.role,
    url: cardUrl,
  },
  twitter: {
    card: "summary_large_image",
    title: fullName,
    description: cardCopy.en.role,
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
