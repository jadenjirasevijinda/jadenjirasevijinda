import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { cardCopy, contactOrder, type CardLanguage } from "@/content/card-language";
import { contactCardPath, fullName, identity } from "@/content/identity";
import { BottomSheet, openSheet } from "./bottom-sheet";

const icons = {
  save: "user-id-linear",
  portfolio: "folder-linear",
  linkedIn: "brand-linkedin",
  email: "letter-linear",
  instagram: "brand-instagram",
  chat: "chat-round-dots-linear",
  download: "download-minimalistic-linear",
  external: "arrow-right-up-linear",
} as const;

type IconName = keyof typeof icons;

function Icon({ name, className }: { name: IconName; className: string }) {
  const mask = `url("/icons/${icons[name]}.svg")`;
  return <span aria-hidden="true" className={className} style={{ maskImage: mask, WebkitMaskImage: mask }} />;
}

type ActionProps = {
  label: string;
  description: ReactNode;
  icon: IconName;
  href?: string | null;
  download?: boolean;
  className?: string;
  indicator?: ReactNode;
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void;
  opensSheet?: boolean;
};

function Action({ label, description, icon, href, download, className, indicator, onClick, opensSheet }: ActionProps) {
  const classes = className ? `contact-link ${className}` : "contact-link";
  const tile = className === "contact-tile";
  const title = <span className="link-title">{label}</span>;
  const subtitle = <span className="link-description">{description}</span>;
  const symbol = <Icon name={icon} className="link-icon" />;
  const content = tile ? (
    <>
      <span className="tile-heading">{symbol}{title}{indicator}</span>
      {subtitle}
    </>
  ) : (
    <>
      {symbol}
      <span className="link-copy">{title}{subtitle}</span>
      {indicator}
    </>
  );

  if (href) return <a className={classes} href={href} download={download}>{content}</a>;

  return (
    <button type="button" className={classes} onClick={onClick} disabled={!onClick} aria-haspopup={opensSheet ? "dialog" : undefined}>
      {content}
    </button>
  );
}

const instagramAccounts = [
  { name: fullName, handle: "@thereal_jasian", url: identity.instagramUrl },
  ...identity.instagramOrganizations,
];

const [emailName, emailDomain] = identity.email.split("@");

type CopyFeedback = "copied" | "manual";

async function copyText(value: string, container: HTMLElement) {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(value);
      return true;
    } catch {
      // Fall back to copying a selected text field.
    }
  }

  const focused = document.activeElement;
  const field = document.createElement("textarea");
  field.className = "clipboard-field";
  field.value = value;
  field.readOnly = true;
  container.append(field);
  try {
    field.select();
    field.setSelectionRange(0, field.value.length);
    return document.execCommand("copy");
  } catch {
    return false;
  } finally {
    field.remove();
    if (focused instanceof HTMLElement) focused.focus({ preventScroll: true });
  }
}

export function ContactLinks({ language }: { language: CardLanguage }) {
  const copy = cardCopy[language];
  const moreSheet = useRef<HTMLDialogElement>(null);
  const instagramSheet = useRef<HTMLDialogElement>(null);
  const [feedback, setFeedback] = useState<CopyFeedback>();
  const dismissTimer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(dismissTimer.current), []);

  async function handleCopy(event: MouseEvent<HTMLButtonElement>) {
    const sheet = event.currentTarget.closest("dialog");
    const copied = await copyText(identity.weChatId, sheet ?? document.body);
    sheet?.close();
    setFeedback(copied ? "copied" : "manual");
    window.clearTimeout(dismissTimer.current);
    if (copied) dismissTimer.current = window.setTimeout(() => setFeedback(undefined), 4400);
  }

  const methods = {
    save: {
      label: copy.save,
      description: copy.saveSubtitle,
      icon: "save",
      href: contactCardPath,
      download: true,
      indicator: <Icon name="download" className="link-indicator" />,
    },
    line: {
      label: copy.line,
      description: copy.lineSubtitle,
      icon: "chat",
      href: identity.vCard.lineUrl,
      indicator: <Icon name="external" className="link-indicator" />,
    },
    wechat: {
      label: copy.wechat,
      description: identity.weChatId,
      icon: "chat",
      onClick: handleCopy,
      indicator: <span className="copy-indicator" aria-hidden="true" />,
    },
  } satisfies Record<(typeof contactOrder)[CardLanguage][number], ActionProps>;
  const order = contactOrder[language];

  return (
    <nav className="contact-links" aria-label={copy.more}>
      <h2 className="desktop-contact-title">{copy.connect}</h2>
      <div className="primary-slot">
        <Action {...methods[order[0]]} key={language} className="primary-link" />
      </div>

      <div className="secondary-grid">
        <Action className="contact-tile" icon="portfolio" label={copy.portfolio} description={copy.portfolioSubtitle} href={identity.portfolioUrl} />
        <Action className="contact-tile" icon="linkedIn" label={copy.linkedIn} description={copy.linkedInSubtitle} href={identity.linkedInUrl} />
        <Action className="contact-tile" icon="instagram" label={copy.instagram} description={copy.instagramSubtitle} indicator={<span className="link-chevron" aria-hidden="true" />} opensSheet
          onClick={event => openSheet(event.currentTarget, instagramSheet.current)} />
        <Action
          className="contact-tile"
          icon="email"
          label={copy.email}
          description={<>{emailName}<wbr />@{emailDomain}</>}
          href={`mailto:${identity.email}`}
        />
      </div>

      <button type="button" className="more-link" aria-haspopup="dialog" onClick={event => openSheet(event.currentTarget, moreSheet.current)}>
        {copy.more}
        <span className="link-chevron" aria-hidden="true" />
      </button>

      <BottomSheet dialogRef={moreSheet} title={copy.more} closeLabel={copy.close}>
        <ul className="sheet-links">
          {order.map(method => <li key={method}><Action {...methods[method]} /></li>)}
        </ul>
      </BottomSheet>

      <BottomSheet dialogRef={instagramSheet} title={copy.instagram} closeLabel={copy.close}>
        <ul className="sheet-links">
          {instagramAccounts.map(({ name, handle, url }) => (
            <li key={url}><Action icon="instagram" label={name} description={handle} href={url}
              indicator={<Icon name="external" className="link-indicator" />} /></li>
          ))}
        </ul>
      </BottomSheet>

      <div className="copy-feedback" role="status">
        {feedback === "manual" ? identity.weChatId : feedback && copy[feedback]}
      </div>
    </nav>
  );
}
