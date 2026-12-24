import type { MetadataRoute } from "next";
import { homepageUrl } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  if (!homepageUrl || process.env.VERCEL_ENV === "preview") {
    return { rules: { userAgent: "*", disallow: "/" } };
  }

  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: new URL("/sitemap.xml", homepageUrl).href,
  };
}
