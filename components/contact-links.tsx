import { contactCardPath, fullName, identity } from "@/content/identity";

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
  description?: string;
  href: string | null;
  icon: IconName;
  action?: "download" | "external";
};

function LinkCopy({ label, description }: Pick<LinkButtonProps, "label" | "description">) {
  return (
    <span className="link-copy">
      <span>{label}</span>
      {description && <span className="link-description">{description}</span>}
    </span>
  );
}

function LinkButton({ label, description, href, icon, action = "external" }: LinkButtonProps) {
  const content = (
    <>
      <Icon name={icon} className="link-icon" />
      <LinkCopy label={label} description={description} />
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

function InstagramLinks() {
  const accounts = [
    { name: fullName, role: "Photos and edits", url: identity.instagramUrl },
    ...identity.instagramOrganizations,
  ];

  return (
    <details className="instagram-links">
      <summary className="contact-link">
        <Icon name="instagram" className="link-icon" />
        <LinkCopy label="Instagram" description="Check out my page and the teams I’m part of!" />
        <span className="link-chevron" aria-hidden="true" />
      </summary>
      <ul className="instagram-accounts">
        {accounts.map(({ name, role, url }) => (
          <li key={url}>
            <a className="instagram-account" href={url}>
              <LinkCopy label={name} description={role} />
              <Icon name="external" className="link-indicator" />
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}

export function ContactLinks() {
  return (
    <nav className="contact-links appear" aria-label="Connect with Jaden">
      <ul>
        <li><LinkButton icon="contact" label="Save Contact" href={contactCardPath} action="download" /></li>
        <li><LinkButton icon="portfolio" label="Portfolio" description="Here’s what I’ve worked on!" href={identity.portfolioUrl} /></li>
        <li><LinkButton icon="linkedIn" label="LinkedIn" description="Expanding your network? Here I am!" href={identity.linkedInUrl} /></li>
        <li><LinkButton icon="email" label="Email" description="Need to contact me? Email me!" href={`mailto:${identity.email}`} /></li>
        <li><InstagramLinks /></li>
        {identity.vCard.lineUrl && (
          <li><LinkButton icon="line" label="Add Friend on LINE" description="Say hi or send me a message." href={identity.vCard.lineUrl} /></li>
        )}
      </ul>
    </nav>
  );
}
