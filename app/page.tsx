import { ContactLinks } from "@/components/contact-links";
import { ProfileHeader } from "@/components/profile-header";
import { SignatureFooter } from "@/components/signature-footer";

// Refresh the year on long-lived deployments.
export const revalidate = 86400;

export default function Home() {
  return (
    <div className="business-card">
      <main>
        <ProfileHeader />
        <ContactLinks />
      </main>
      <SignatureFooter />
    </div>
  );
}
