"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { cardCopy, type CardLanguage } from "@/content/card-language";
import { ContactLinks } from "./contact-links";
import { LanguagePicker, ProfileHeader } from "./profile-header";
import { SignatureFooter } from "./signature-footer";

const languageKey = "business-card-language";
const desktopViewKey = "business-card-desktop-view";
const desktopViews = ["website", "card"] as const;
type DesktopView = (typeof desktopViews)[number];

function subscribeToPreferences(callback: () => void) {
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

const defaultView = () => "website" as const;

function browserView(): DesktopView {
  try {
    return localStorage.getItem(desktopViewKey) === "card" ? "card" : defaultView();
  } catch {
    return defaultView();
  }
}

export function BusinessCard({ shareUrl }: { shareUrl: string }) {
  const initialLanguage = useSyncExternalStore(subscribeToPreferences, browserLanguage, serverLanguage);
  const initialView = useSyncExternalStore(subscribeToPreferences, browserView, defaultView);
  const [selectedLanguage, setSelectedLanguage] = useState<CardLanguage>();
  const [selectedView, setSelectedView] = useState<DesktopView>();
  const language = selectedLanguage ?? initialLanguage;
  const view = selectedView ?? initialView;
  const copy = cardCopy[language];

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  function selectLanguage(nextLanguage: CardLanguage) {
    try {
      localStorage.setItem(languageKey, nextLanguage);
    } catch {
      // Keep the choice for the current page when storage is unavailable.
    }
    setSelectedLanguage(nextLanguage);
  }

  function selectView(nextView: DesktopView) {
    try {
      localStorage.setItem(desktopViewKey, nextView);
    } catch {
      // Keep the choice in memory if storage is unavailable.
    }
    setSelectedView(nextView);
  }

  return (
    <div className="business-card" data-desktop-view={view}>
      <div className="desktop-view-switch" role="group" aria-label={copy.view}>
        {desktopViews.map(option => (
          <button key={option} type="button" aria-pressed={view === option} onClick={() => selectView(option)}>
            {copy[option]}
          </button>
        ))}
      </div>
      <main className="card-main">
        <ProfileHeader language={language} onSelectLanguage={selectLanguage} />
        <ContactLinks language={language} shareUrl={shareUrl} />
      </main>
      <SignatureFooter language={language}
        languagePicker={<LanguagePicker language={language} onSelectLanguage={selectLanguage} />} />
    </div>
  );
}
