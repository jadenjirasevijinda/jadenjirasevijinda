"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cardCopy, type CardLanguage } from "@/content/card-language";
import { identity } from "@/content/identity";

async function copyWeChatId() {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(identity.weChatId);
      return true;
    } catch {
      // Try browser support for copying a selected text field.
    }
  }

  const focused = document.activeElement;
  const field = document.createElement("textarea");
  field.value = identity.weChatId;
  field.readOnly = true;
  field.style.cssText = "position:fixed;inset:0 auto auto 0;opacity:0;pointer-events:none";
  document.body.append(field);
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

export function WeChatButton({ icon, language, primary }: { icon: ReactNode; language: CardLanguage; primary: boolean }) {
  const [feedback, setFeedback] = useState<"copied" | "copyFailed">();
  const dismissTimer = useRef<number | undefined>(undefined);
  const copy = cardCopy[language];

  useEffect(() => () => window.clearTimeout(dismissTimer.current), []);

  async function handleCopy() {
    const copied = await copyWeChatId();
    setFeedback(copied ? "copied" : "copyFailed");
    window.clearTimeout(dismissTimer.current);
    dismissTimer.current = window.setTimeout(() => setFeedback(undefined), 3800);
  }

  return (
    <>
      <button type="button" className={primary ? "contact-link primary-link" : "contact-link"} onClick={handleCopy} lang={language}>
        {icon}
        <span className="link-copy">
          <span>{copy.wechat}</span>
          <span className="link-description">{identity.weChatId}</span>
        </span>
        <span className="copy-indicator" aria-hidden="true" />
        <span className="contact-sweep" aria-hidden="true" />
      </button>
      <div className="copy-feedback" role="status" lang={language}>
        {feedback && copy[feedback]}
      </div>
    </>
  );
}
