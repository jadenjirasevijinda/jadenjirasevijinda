import type { MetadataRoute } from "next";
import { homepageUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return homepageUrl ? [{ url: homepageUrl.href }] : [];
}
