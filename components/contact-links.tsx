import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import Image from "next/image";
import { cardCopy, type CardLanguage } from "@/content/card-language";
import { contactCardPath, fullName, identity } from "@/content/identity";
import { BottomSheet, dismissSheet, openSheet } from "./bottom-sheet";

const icons = {
  save: "user-id-linear",
  portfolio: "folder-linear",
  linkedIn: "brand-linkedin",
  email: "letter-linear",
  instagram: "brand-instagram",
  chat: "chat-round-dots-linear",
  messages: "chat-overlap",
  download: "download-minimalistic-linear",
  external: "arrow-right-up-linear",
  qr: "qr-code",
  share: "share",
} as const;

type IconName = keyof typeof icons;

function Icon({ name, className }: { name: IconName; className: string }) {
  const mask = `url("/icons/${icons[name]}.svg")`;
  return <span aria-hidden="true" className={className} style={{ maskImage: mask, WebkitMaskImage: mask }} />;
}

type ActionProps = {
  label: string;
  description?: string;
  icon: IconName;
  href?: string | null;
  download?: boolean;
  className?: string;
  indicator?: ReactNode;
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void;
  opensSheet?: boolean;
};

const contactMethods = ["save", "line", "wechat"] as const;
type ContactMethod = (typeof contactMethods)[number];

const primaryMethods = {
  en: ["save"],
  th: ["line", "save"],
  zh: ["line", "wechat"],
} satisfies Record<CardLanguage, readonly ContactMethod[]>;

function Action({ label, description, icon, href, download, className, indicator, onClick, opensSheet }: ActionProps) {
  const classes = className ? `contact-link ${className}` : "contact-link";
  const content = (
    <>
      <Icon name={icon} className="link-icon" />
      <span className="link-copy">
        <span className="link-title">{label}</span>
        {description && <span className="link-description">{description}</span>}
      </span>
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

export function ContactLinks({ language, shareUrl }: { language: CardLanguage; shareUrl: string }) {
  const copy = cardCopy[language];
  const moreSheet = useRef<HTMLDialogElement>(null);
  const instagramSheet = useRef<HTMLDialogElement>(null);
  const qrSheet = useRef<HTMLDialogElement>(null);
  const [feedback, setFeedback] = useState<CopyFeedback>();
  const [qrRequested, setQrRequested] = useState(false);
  const [canShare, setCanShare] = useState(false);
  const [qrFeedback, setQrFeedback] = useState<"linkCopied" | "copyLinkManually" | "shareUnavailable">();
  const dismissTimer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(dismissTimer.current), []);

  async function handleCopy(event: MouseEvent<HTMLButtonElement>) {
    const sheet = event.currentTarget.closest("dialog");
    const copied = await copyText(identity.weChatId, sheet ?? document.body);
    await dismissSheet(sheet);
    setFeedback(copied ? "copied" : "manual");
    window.clearTimeout(dismissTimer.current);
    if (copied) dismissTimer.current = window.setTimeout(() => setFeedback(undefined), 4400);
  }

  function showQr(event: MouseEvent<HTMLButtonElement>) {
    setQrRequested(true);
    setQrFeedback(undefined);
    setCanShare(typeof navigator.share === "function" &&
      (navigator.canShare?.({ title: fullName, url: shareUrl }) ?? true));
    openSheet(event.currentTarget, qrSheet.current);
  }

  async function copyShareLink() {
    const sheet = qrSheet.current;
    if (!sheet) return;
    const copied = await copyText(shareUrl, sheet);
    if (sheet.open) setQrFeedback(copied ? "linkCopied" : "copyLinkManually");
  }

  async function shareCard() {
    try {
      await navigator.share({ title: fullName, url: shareUrl });
    } catch (error) {
      if (!(error instanceof DOMException && error.name === "AbortError") && qrSheet.current?.open) {
        setQrFeedback("shareUnavailable");
      }
    }
  }

  const actions = {
    save: {
      icon: "save",
      label: copy.save,
      description: copy.saveSubtitle,
      href: contactCardPath,
      download: true,
      indicator: <Icon name="download" className="link-indicator" />,
    },
    line: {
      icon: "chat",
      label: copy.line,
      description: copy.lineSubtitle,
      href: identity.vCard.lineUrl,
      indicator: <Icon name="external" className="link-indicator" />,
    },
    wechat: {
      icon: "messages",
      label: copy.wechat,
      description: copy.wechatSubtitle,
      onClick: handleCopy,
      indicator: <span className="copy-indicator" aria-hidden="true" />,
    },
  } satisfies Record<ContactMethod, ActionProps>;
  const available = contactMethods.filter(method => method !== "line" || actions.line.href);
  const preferred: readonly ContactMethod[] = primaryMethods[language];
  const primary = preferred.filter(method => available.includes(method));
  if (!primary.length) primary.push("save");
  const additional = available.filter(method => !primary.includes(method));

  return (
    <nav className="contact-links" aria-label={copy.more}>
      <h2 className="desktop-contact-title">{copy.connect}</h2>
      <div className="primary-slot">
        {primary.map(method => <Action key={`${language}-${method}`} className="primary-link" {...actions[method]} />)}
      </div>

      <div className="secondary-grid">
        <Action className="contact-tile" icon="portfolio" label={copy.portfolio} description={copy.portfolioSubtitle} href={identity.portfolioUrl} />
        <Action className="contact-tile" icon="linkedIn" label={copy.linkedIn} description={copy.linkedInSubtitle} href={identity.linkedInUrl} />
        <Action className="contact-tile" icon="instagram" label={copy.instagram} description={copy.instagramSubtitle}
          indicator={<span className="link-chevron" aria-hidden="true" />} opensSheet
          onClick={event => openSheet(event.currentTarget, instagramSheet.current)} />
        <Action
          className="contact-tile"
          icon="email"
          label={copy.email}
          description={copy.emailSubtitle}
          href={`mailto:${identity.email}`}
        />
      </div>

      <button type="button" className="more-link" aria-haspopup="dialog" onClick={event => openSheet(event.currentTarget, moreSheet.current)}>
        {copy.more}
        <span className="link-chevron" aria-hidden="true" />
      </button>

      <BottomSheet dialogRef={moreSheet} title={copy.more} closeLabel={copy.close}>
        <ul className="sheet-links">
          {additional.map(method => <li key={method}><Action {...actions[method]} /></li>)}
          <li><Action icon="qr" label={copy.shareQr} description={copy.shareQrSubtitle}
            opensSheet onClick={showQr} indicator={<span className="link-chevron" aria-hidden="true" />} /></li>
        </ul>
      </BottomSheet>

      <BottomSheet dialogRef={qrSheet} title={copy.shareQr} closeLabel={copy.close} backLabel={copy.backToMore}>
        {qrRequested && (
          <div className="qr-share">
            <div className="qr-identity">
              <Image className="qr-portrait" src="/media/card-portrait.webp" alt="" width={40} height={40} unoptimized />
              <p lang="en">{fullName}</p>
            </div>
            <div className="qr-frame">
              <Image className="qr-image" src="/card-qr.svg" alt={copy.qrAlt} width={232} height={232} unoptimized />
            </div>
            <p className="qr-instruction">{copy.scanQr}</p>
            <div className="qr-actions">
              <button className="contact-link qr-button qr-copy" type="button" onClick={copyShareLink}>
                <span className="copy-indicator" aria-hidden="true" />
                {copy.copyLink}
              </button>
              {canShare && (
                <button className="contact-link qr-button" type="button" onClick={shareCard}>
                  <Icon name="share" className="link-icon" />
                  {copy.share}
                </button>
              )}
            </div>
            <div className="qr-feedback" role="status">{qrFeedback && copy[qrFeedback]}</div>
            {qrFeedback === "copyLinkManually" && (
              <input className="qr-url" type="url" aria-label={copy.copyLink} value={shareUrl} readOnly
                ref={field => { field?.focus(); field?.select(); }}
                onFocus={event => event.currentTarget.select()} />
            )}
          </div>
        )}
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
