import { identity, publicCardUrl } from "@/content/identity";

export const palette = {
  forest: "#15382A",
  onyx: "#101210",
  white: "#FFFFFF",
  gold: "#D5BE8A",
};

const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const configuredUrl = identity.websiteUrl || process.env.SITE_URL ||
  (productionHost ? `https://${productionHost}` : undefined);

export const homepageUrl = configuredUrl ? new URL("/", configuredUrl) : undefined;
export const canonicalCardUrl = homepageUrl ?? new URL(publicCardUrl);
