"use client";

import { useId, useRef, useSyncExternalStore, type Ref } from "react";
import { actionOrder, cardCopy, type CardLanguage } from "@/content/card-language";
import { contactCardPath, fullName, identity } from "@/content/identity";
import { ContactActionFeedback } from "./contact-action-feedback";
import { SaveContactLink } from "./save-contact-link";
import { WeChatButton } from "./wechat-button";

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
  language?: CardLanguage;
};

function LinkCopy({ label, description, language }: Pick<LinkButtonProps, "label" | "description" | "language">) {
  return (
    <span className="link-copy" lang={language}>
      <span>{label}</span>
      {description && <span className="link-description">{description}</span>}
    </span>
  );
}

function LinkButton({ label, description, href, icon, language }: LinkButtonProps) {
  const content = (
    <>
      <Icon name={icon} className="link-icon" />
      <LinkCopy label={label} description={description} language={language} />
      {href
        ? <Icon name="external" className="link-indicator" />
        : <span className="link-status">Coming soon</span>}
    </>
  );

  if (!href) {
    return <span className="contact-link unavailable" role="link" aria-disabled="true">{content}</span>;
  }

  return (
    <a className="contact-link" href={href}>
      {content}
      <span className="contact-sweep" aria-hidden="true" />
    </a>
  );
}

const instagramAccounts = [
  { name: fullName, handle: "@thereal_jasian", url: identity.instagramUrl },
  ...identity.instagramOrganizations,
];

function InstagramAccounts() {
  return (
    <ul className="instagram-accounts">
      {instagramAccounts.map(({ name, handle, url }) => (
        <li key={url}>
          <a className="contact-link instagram-account" href={url}>
            <Icon name="instagram" className="link-icon" />
            <LinkCopy label={name} description={handle} />
            <Icon name="external" className="link-indicator" />
            <span className="contact-sweep" aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}

const phoneLayout = "(max-width: 40rem), (max-width: 64rem) and (max-height: 32rem) and (orientation: landscape)";

function subscribeToPhoneLayout(callback: () => void) {
  const query = window.matchMedia(phoneLayout);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

function InstagramLinks() {
  const phone = useSyncExternalStore(subscribeToPhoneLayout, () => window.matchMedia(phoneLayout).matches, () => false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const headingId = useId();
  const trigger = (
    <>
      <Icon name="instagram" className="link-icon" />
      <LinkCopy label="Instagram" description="My page and the teams I’m part of" />
      <span className="link-chevron" aria-hidden="true" />
      <span className="contact-sweep" aria-hidden="true" />
    </>
  );

  if (phone) {
    return (
      <>
        <button type="button" className="contact-link" aria-haspopup="dialog" onClick={() => dialogRef.current?.showModal()}>
          {trigger}
        </button>
        <dialog ref={dialogRef} className="instagram-dialog" aria-labelledby={headingId}>
          <div className="instagram-dialog-header">
            <h2 id={headingId}>Instagram</h2>
            <form method="dialog">
              <button type="submit">Close</button>
            </form>
          </div>
          <InstagramAccounts />
        </dialog>
      </>
    );
  }

  return (
    <details className="instagram-links">
      <summary className="contact-link">{trigger}</summary>
      <InstagramAccounts />
    </details>
  );
}

export function ContactLinks({ language, listRef }: { language: CardLanguage; listRef: Ref<HTMLUListElement> }) {
  const copy = cardCopy[language];
  const actions = {
    save: (
      <SaveContactLink
        href={contactCardPath}
        icon={<Icon name="contact" className="link-icon" />}
        indicator={<Icon name="download" className="link-indicator" />}
        language={language}
        primary={language !== "zh"}
      />
    ),
    portfolio: <LinkButton icon="portfolio" label={copy.portfolio} description={copy.portfolioSubtitle} href={identity.portfolioUrl} language={language} />,
    linkedIn: <LinkButton icon="linkedIn" label="LinkedIn" description="Expanding your network? Here I am!" href={identity.linkedInUrl} />,
    email: <LinkButton icon="email" label={copy.email} description={identity.email} href={`mailto:${identity.email}`} language={language} />,
    instagram: <InstagramLinks />,
    line: identity.vCard.lineUrl && <LinkButton icon="line" label={copy.line} description={copy.lineSubtitle} href={identity.vCard.lineUrl} language={language} />,
    wechat: <WeChatButton icon={<Icon name="line" className="link-icon" />} language={language} primary={language === "zh"} />,
  };

  return (
    <ContactActionFeedback>
      <ul ref={listRef}>
        {actionOrder[language].map(action => actions[action] && (
          <li key={action}>{actions[action]}</li>
        ))}
      </ul>
    </ContactActionFeedback>
  );
}
