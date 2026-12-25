"use client";

import { useId, useState, type ReactNode } from "react";

type SaveContactLinkProps = {
  href: string;
  icon: ReactNode;
  indicator: ReactNode;
};

export function SaveContactLink({ href, icon, indicator }: SaveContactLinkProps) {
  const [opened, setOpened] = useState(false);
  const descriptionId = useId();

  return (
    <a
      className="contact-link primary-link"
      href={href}
      aria-label="Save Contact"
      aria-describedby={descriptionId}
      onClick={() => setOpened(true)}
    >
      {icon}
      <span className="link-copy">
        <span>Save Contact</span>
        <span className="link-description" id={descriptionId} role="status">
          {opened ? "Open the card to add me." : "Download my contact card."}
        </span>
      </span>
      {indicator}
      <span className="contact-sweep" aria-hidden="true" />
    </a>
  );
}
