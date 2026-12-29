import { BusinessCard } from "@/components/business-card";
import { SignatureFooter } from "@/components/signature-footer";

export const revalidate = 86400;

export default function Home() {
  return (
    <div className="business-card">
      <main>
        <BusinessCard />
      </main>
      <SignatureFooter />
    </div>
  );
}
