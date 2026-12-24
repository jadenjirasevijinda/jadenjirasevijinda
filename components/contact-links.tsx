import { contactCardPath, identity } from "@/content/identity";

const icons = {
  contact: "user-id-linear",
  portfolio: "folder-linear",
  linkedIn: "brand-linkedin",
  email: "letter-linear",
  instagram: "brand-instagram",
  line: "chat-round-dots-linear",
  download: "download-minimalistic-linear",
  external: "arrow-right-up-linear",
} as const;

type IconName = keyof typeof icons;

function Icon({ name, className }: { name: IconName; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={className}
      style={{ maskImage: `url("/icons/${icons[name]}.svg")`, WebkitMaskImage: `url("/icons/${icons[name]}.svg")` }}
    />
  );
}

type LinkButtonProps = {
  label: string;
  href: string | null;
  icon: IconName;
  action?: "download" | "external";
};

function LinkButton({ label, href, icon, action = "external" }: LinkButtonProps) {
  const content = (
    <>
      <Icon name={icon} className="link-icon" />
      <span>{label}</span>
      {href
        ? <Icon name={action} className="link-indicator" />
        : <span className="link-status">Coming soon</span>}
    </>
  );

  if (!href) {
    return <span className="contact-link unavailable" role="link" aria-disabled="true">{content}</span>;
  }

  return (
    <a className={action === "download" ? "contact-link primary-link" : "contact-link"} href={href}>
      {content}
    </a>
  );
}

export function ContactLinks() {
  return (
    <nav className="contact-links appear" aria-label="Connect with Jaden">
      <ul>
        <li><LinkButton icon="contact" label="Save Contact" href={contactCardPath} action="download" /></li>
        <li><LinkButton icon="portfolio" label="Portfolio" href={identity.portfolioUrl} /></li>
        <li><LinkButton icon="linkedIn" label="LinkedIn" href={identity.linkedInUrl} /></li>
        <li><LinkButton icon="email" label="Email" href={`mailto:${identity.email}`} /></li>
        <li><LinkButton icon="instagram" label="Instagram" href={identity.instagramUrl} /></li>
        {identity.vCard.lineUrl && (
          <li><LinkButton icon="line" label="Add Friend on LINE" href={identity.vCard.lineUrl} /></li>
        )}
      </ul>
    </nav>
  );
}
