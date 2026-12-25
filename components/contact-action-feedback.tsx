"use client";

import { useEffect, useRef, type MouseEvent, type ReactNode } from "react";

const outboundSweepMs = 220;

export function ContactActionFeedback({ children }: { children: ReactNode }) {
  const navigationTimer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(navigationTimer.current), []);

  function playFeedback(event: MouseEvent<HTMLElement>) {
    if (event.defaultPrevented || event.button !== 0 || !(event.target instanceof Element)) return;

    const action = event.target.closest<HTMLElement>("a.contact-link, summary.contact-link, a.instagram-account");
    const sweep = action?.querySelector(".contact-sweep");
    if (!action || !sweep) return;
    window.clearTimeout(navigationTimer.current);

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      action.dataset.glowing = "true";
      return;
    }

    const outbound = !window.matchMedia("(pointer: coarse)").matches &&
      action instanceof HTMLAnchorElement &&
      (action.protocol === "https:" || action.protocol === "http:") &&
      action.origin !== window.location.origin && (!action.target || action.target === "_self") &&
      !action.hasAttribute("download") && !event.metaKey && !event.ctrlKey && !event.altKey && !event.shiftKey;

    sweep.getAnimations().forEach(animation => animation.cancel());
    sweep.animate([
      { opacity: 1, transform: "translateX(-100%)" },
      { opacity: 1, transform: "translateX(100%)" },
    ], { duration: outbound ? outboundSweepMs : 550, easing: "ease-out" });

    if (outbound) {
      event.preventDefault();
      navigationTimer.current = window.setTimeout(() => window.location.assign(action.href), outboundSweepMs);
    }
  }

  return <nav className="contact-links appear" aria-label="Connect with Jaden" onClick={playFeedback}>{children}</nav>;
}
