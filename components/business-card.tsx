"use client";

import { useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import { cardCopy, type CardLanguage } from "@/content/card-language";
import { ContactLinks } from "./contact-links";
import { ProfileHeader } from "./profile-header";

const languageKey = "business-card-language";

function subscribeToLanguage(callback: () => void) {
  window.addEventListener("languagechange", callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener("languagechange", callback);
    window.removeEventListener("storage", callback);
  };
}

function browserLanguage(): CardLanguage {
  try {
    const saved = localStorage.getItem(languageKey);
    if (saved === "en" || saved === "th" || saved === "zh") return saved;
  } catch {
    // Language selection also works when storage is unavailable.
  }

  const primaryLanguage = navigator.language.toLowerCase().split("-")[0];
  return primaryLanguage === "th" || primaryLanguage === "zh" ? primaryLanguage : "en";
}

const serverLanguage = () => "en" as const;

export function BusinessCard() {
  const initialLanguage = useSyncExternalStore(subscribeToLanguage, browserLanguage, serverLanguage);
  const [selectedLanguage, setSelectedLanguage] = useState<CardLanguage>();
  const language = selectedLanguage ?? initialLanguage;
  const listRef = useRef<HTMLUListElement>(null);
  const positions = useRef<Map<Element, number> | null>(null);

  function selectLanguage(nextLanguage: CardLanguage) {
    try {
      localStorage.setItem(languageKey, nextLanguage);
    } catch {
      // Keep the choice for the current page when storage is unavailable.
    }
    if (nextLanguage === language) return;

    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches && listRef.current) {
      positions.current = new Map(
        Array.from(listRef.current.children, row => [row, row.getBoundingClientRect().top]),
      );
    }
    setSelectedLanguage(nextLanguage);
  }

  useLayoutEffect(() => {
    const previousPositions = positions.current;
    positions.current = null;
    if (!previousPositions) return;

    for (const row of previousPositions.keys()) {
      row.getAnimations().forEach(animation => animation.cancel());
    }
    const moves = Array.from(previousPositions, ([row, top]) => ({
      row,
      distance: top - row.getBoundingClientRect().top,
    }));

    for (const { row, distance } of moves) {
      if (distance) {
        row.animate(
          [{ transform: `translateY(${distance}px)` }, { transform: "translateY(0)" }],
          { duration: 320, easing: "cubic-bezier(.2, .75, .25, 1)" },
        );
      }
    }
  }, [language]);

  return (
    <>
      <ProfileHeader language={language} role={cardCopy[language].role} onSelectLanguage={selectLanguage} />
      <ContactLinks language={language} listRef={listRef} />
    </>
  );
}
