import { BusinessCard } from "@/components/business-card";
import { canonicalCardUrl } from "@/lib/site";

export const revalidate = 86400;

export default function Home() {
  return <BusinessCard shareUrl={canonicalCardUrl.href} />;
}
