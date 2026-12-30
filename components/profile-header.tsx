import { useEffect, useId, useRef, useState } from "react";
import { cardCopy, cardSkills, languageOptions, type CardLanguage } from "@/content/card-language";
import { displayNames, fullName, identity } from "@/content/identity";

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

export function ProfileHeader({ language, onSelectLanguage }: ProfileHeaderProps) {
  const copy = cardCopy[language];
  const skills = cardSkills[language];
  const skillsRailId = useId();
  const [firstRole, secondRole, school] = copy.role.split(" · ");

  return (
    <header className="identity" lang={language}>
      <div className="header-toolbar">
        <LanguagePicker language={language} onSelectLanguage={onSelectLanguage} />
      </div>
      <div className="identity-content">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="portrait"
          src={identity.photo.src}
          alt={identity.photo.alt}
          width={84}
          height={84}
          fetchPriority="high"
        />
        <h1>{displayNames[language]}</h1>
        {language !== "en" && <p className="profile-secondary-name" lang="en">{fullName}</p>}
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
      <div className="skills-rail">
        <span id={skillsRailId}>{skills.title}</span>
        <div className="skills-scroll" role="region" aria-labelledby={skillsRailId} tabIndex={0}>
          <SkillList items={skills.items} />
        </div>
      </div>
    </header>
  );
}

function SkillList({ items }: { items: readonly string[] }) {
  return <ul>{items.map(skill => <li key={skill}>{skill}</li>)}</ul>;
}
