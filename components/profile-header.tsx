import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { cardCopy, cardSkills, languageOptions, type CardLanguage } from "@/content/card-language";
import { fullName } from "@/content/identity";

type ProfileHeaderProps = {
  language: CardLanguage;
  onSelectLanguage: (language: CardLanguage) => void;
};

export function LanguagePicker({ language, onSelectLanguage }: ProfileHeaderProps) {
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
      <div className="language-options" id={optionsId} role="group" aria-label={groupLabel} inert={!open}>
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
const skillsScrollSpeed = 16;

function subscribeToMotion(callback: () => void) {
  const query = window.matchMedia(motionPreference);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

function prefersReducedMotion() {
  return window.matchMedia(motionPreference).matches;
}

function SkillsRail({ language, playing, reducedMotion, onManualScroll, onToggle }: {
  language: CardLanguage;
  playing: boolean;
  reducedMotion: boolean;
  onManualScroll: () => void;
  onToggle: () => void;
}) {
  const id = useId();
  const scrollRef = useRef<HTMLDivElement>(null);
  const skills = cardSkills[language];

  function advance() {
    const rail = scrollRef.current;
    if (!rail) return;
    const items = Array.from(rail.querySelectorAll<HTMLLIElement>("ul:first-child li"));
    const start = items[0]?.offsetLeft ?? 0;
    const next = items.find(item => item.offsetLeft - start > rail.scrollLeft + 2);
    rail.scrollTo({
      left: next ? next.offsetLeft - start : 0,
      behavior: reducedMotion ? "instant" : "smooth",
    });
  }

  useEffect(() => {
    if (!playing) return;
    const rail = scrollRef.current;
    const list = rail?.querySelector("ul");
    if (!rail || !list) return;

    let loopWidth = 0;
    let position = rail.scrollLeft;
    let lastFrame: number | undefined;
    let frameId = 0;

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

    const observer = new ResizeObserver(() => {
      loopWidth = list.getBoundingClientRect().width;
      if (loopWidth && !frameId) {
        lastFrame = undefined;
        frameId = window.requestAnimationFrame(scrollFrame);
      } else if (!loopWidth && frameId) {
        window.cancelAnimationFrame(frameId);
        frameId = 0;
      }
    });
    observer.observe(list);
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
      {!reducedMotion && (
        <button type="button" className="pause-toggle" aria-label={playing ? cardCopy[language].pauseSkills : cardCopy[language].resumeSkills}
          onClick={onToggle}>
          <span className={playing ? "pause-mark" : "play-mark"} aria-hidden="true" />
        </button>
      )}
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
          <span className="role-positions">
            <span>{firstRole}</span>
            <span>{secondRole}</span>
          </span>
          <span className="role-school">{school}</span>
        </p>
        <span className="name-rule" aria-hidden="true" />
        <section className="profile-skills">
          <h2>{skills.title}</h2>
          <SkillList items={skills.items} />
        </section>
      </div>
      <SkillsRail
        key={language}
        language={language}
        playing={autoScroll}
        reducedMotion={reducedMotion}
        onManualScroll={() => setPlaying(false)}
        onToggle={() => setPlaying(current => !current)}
      />
    </header>
  );
}

function SkillList({ items, decorative }: { items: readonly string[]; decorative?: boolean }) {
  return <ul aria-hidden={decorative}>{items.map(skill => <li key={skill}>{skill}</li>)}</ul>;
}
