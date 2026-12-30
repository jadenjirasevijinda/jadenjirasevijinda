import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { cardCopy, cardSkills, languageOptions, type CardLanguage } from "@/content/card-language";
import { fullName } from "@/content/identity";

type ProfileHeaderProps = {
  language: CardLanguage;
  onSelectLanguage: (language: CardLanguage) => void;
};

function LanguagePicker({ language, onSelectLanguage }: ProfileHeaderProps) {
  const [open, setOpen] = useState(false);
  const pickerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const optionsId = useId();
  const groupLabel = cardCopy[language].language;
  const current = languageOptions.find(option => option.code === language)!;

  useEffect(() => {
    if (!open) return;

    function dismissOutside(event: PointerEvent) {
      if (event.target instanceof Node && !pickerRef.current?.contains(event.target)) setOpen(false);
    }

    document.addEventListener("pointerdown", dismissOutside);
    return () => document.removeEventListener("pointerdown", dismissOutside);
  }, [open]);

  function closeAndFocus() {
    triggerRef.current?.focus({ preventScroll: true });
    setOpen(false);
  }

  return (
    <div
      ref={pickerRef}
      className="language-picker"
      onBlur={event => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={event => {
        if (!open || event.key !== "Escape") return;
        event.preventDefault();
        event.stopPropagation();
        closeAndFocus();
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        className="language-trigger"
        aria-label={`${groupLabel} · ${current.label}`}
        aria-expanded={open}
        aria-controls={optionsId}
        onClick={() => setOpen(!open)}
      >
        {current.label}
        <span className="language-chevron" aria-hidden="true" />
      </button>
      <div className="language-options" id={optionsId} role="group" aria-label={groupLabel} hidden={!open}>
        {languageOptions.map(({ code, label }) => (
          <button key={code} type="button" lang={code} aria-pressed={language === code} onClick={() => {
            onSelectLanguage(code);
            closeAndFocus();
          }}>
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}

const motionPreference = "(prefers-reduced-motion: reduce)";
const skillsScrollSpeed = 22;

function subscribeToMotion(callback: () => void) {
  const query = window.matchMedia(motionPreference);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

function prefersReducedMotion() {
  return window.matchMedia(motionPreference).matches;
}

function SkillsRail({ language, playing, reducedMotion, onManualScroll }: {
  language: CardLanguage;
  playing: boolean;
  reducedMotion: boolean;
  onManualScroll: () => void;
}) {
  const id = useId();
  const scrollRef = useRef<HTMLDivElement>(null);
  const skills = cardSkills[language];

  function advance() {
    const rail = scrollRef.current;
    if (!rail) return;
    const end = rail.scrollWidth - rail.clientWidth;
    const next = Array.from(rail.querySelectorAll("li"))
      .find(item => item.offsetLeft > rail.scrollLeft + 2);
    rail.scrollTo({
      left: rail.scrollLeft >= end - 2 ? 0 : next?.offsetLeft ?? end,
      behavior: reducedMotion ? "instant" : "smooth",
    });
  }

  useEffect(() => {
    if (!playing) return;
    const rail = scrollRef.current;
    const list = rail?.querySelector("ul");
    if (!rail || !list) return;

    let loopWidth = list.getBoundingClientRect().width;
    let position = rail.scrollLeft;
    let lastFrame: number | undefined;
    let frameId: number;

    const observer = new ResizeObserver(() => {
      loopWidth = list.getBoundingClientRect().width;
    });
    observer.observe(list);

    const scrollFrame = (now: number) => {
      const elapsed = lastFrame === undefined ? 0 : Math.min(now - lastFrame, 50);
      lastFrame = now;

      if (loopWidth && !document.hidden && !document.querySelector("dialog[open]")) {
        // Keep fractional progress even when the browser rounds scrollLeft.
        position = (position + elapsed * skillsScrollSpeed / 1000) % loopWidth;
        rail.scrollLeft = position;
      }
      frameId = window.requestAnimationFrame(scrollFrame);
    };

    frameId = window.requestAnimationFrame(scrollFrame);
    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(frameId);
    };
  }, [playing]);

  return (
    <div className="skills-rail">
      <span id={id}>{skills.title}</span>
      <div
        ref={scrollRef}
        className="skills-scroll"
        role="region"
        aria-labelledby={id}
        tabIndex={0}
        onFocus={onManualScroll}
        onPointerDown={onManualScroll}
        onWheel={onManualScroll}
      >
        <div className="skills-track">
          <SkillList items={skills.items} />
          <SkillList items={skills.items} decorative />
        </div>
      </div>
      <button type="button" className="skills-next" aria-label={cardCopy[language].nextSkills} onClick={() => {
        onManualScroll();
        advance();
      }}>
        <span aria-hidden="true" />
      </button>
    </div>
  );
}

export function ProfileHeader({ language, onSelectLanguage }: ProfileHeaderProps) {
  const copy = cardCopy[language];
  const skills = cardSkills[language];
  const reducedMotion = useSyncExternalStore(subscribeToMotion, prefersReducedMotion, () => false);
  const [playing, setPlaying] = useState(true);
  const [firstRole, secondRole, school] = copy.role.split(" · ");
  const autoScroll = playing && !reducedMotion;

  return (
    <header className="identity" lang={language}>
      <div className="header-toolbar">
        <LanguagePicker language={language} onSelectLanguage={onSelectLanguage} />
        <button type="button" className="pause-toggle" disabled={reducedMotion} onClick={() => setPlaying(!playing)}>
          <span className={autoScroll ? "pause-mark" : "play-mark"} aria-hidden="true" />
          {autoScroll ? copy.pause : copy.play}
        </button>
      </div>
      <div className="identity-content">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="portrait"
          src="/media/card-portrait.webp"
          alt={copy.portraitAlt}
          width={84}
          height={84}
          fetchPriority="high"
        />
        <h1 lang="en">{fullName}</h1>
        <p className="role-line">
          {firstRole} · {secondRole}<span className="role-divider"> · </span>
          <span className="role-school">{school}</span>
        </p>
        <span className="name-rule" aria-hidden="true" />
        <section className="profile-skills">
          <div>
            <h2>{skills.highlights}</h2>
            <p>{skills.description}</p>
          </div>
          <SkillList items={skills.items} />
        </section>
      </div>
      <SkillsRail
        key={language}
        language={language}
        playing={autoScroll}
        reducedMotion={reducedMotion}
        onManualScroll={() => setPlaying(false)}
      />
    </header>
  );
}

function SkillList({ items, decorative }: { items: readonly string[]; decorative?: boolean }) {
  return <ul aria-hidden={decorative}>{items.map(skill => <li key={skill}>{skill}</li>)}</ul>;
}
