import type { Metadata, Viewport } from "next";
import type { CSSProperties, ReactNode } from "react";
import { fullName, identity } from "@/content/identity";
import { homepageUrl, palette } from "@/lib/site";
import "./globals.css";

const previewHost = process.env.VERCEL_URL;

export const metadata: Metadata = {
  metadataBase: homepageUrl ?? new URL(previewHost ? `https://${previewHost}` : "http://127.0.0.1:3000"),
  title: fullName,
  description: identity.description,
  alternates: homepageUrl && { canonical: homepageUrl },
  openGraph: {
    type: "website",
    title: fullName,
    description: identity.description,
    url: homepageUrl,
    images: [{ url: "/social-preview.png", width: 1200, height: 630, alt: fullName }],
  },
  twitter: {
    card: "summary_large_image",
    title: fullName,
    description: identity.description,
    images: ["/social-preview.png"],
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
