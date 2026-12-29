"use client";

import { useState, type ReactNode } from "react";
import { cardCopy, type CardLanguage } from "@/content/card-language";

type SaveContactLinkProps = {
  href: string;
  icon: ReactNode;
  indicator: ReactNode;
  language: CardLanguage;
  primary: boolean;
};

export function SaveContactLink({ href, icon, indicator, language, primary }: SaveContactLinkProps) {
  const [opened, setOpened] = useState(false);
  const copy = cardCopy[language];

  return (
    <a
      className={primary ? "contact-link primary-link" : "contact-link"}
      href={href}
      lang={language}
      onClick={() => setOpened(true)}
    >
      {icon}
      <span className="link-copy">
        <span>{copy.save}</span>
        <span className="link-description" role="status">
          {opened ? copy.saveOpened : copy.saveSubtitle}
        </span>
      </span>
      {indicator}
      <span className="contact-sweep" aria-hidden="true" />
    </a>
  );
}
