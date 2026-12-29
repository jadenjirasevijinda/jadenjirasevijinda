import { Fragment } from "react";
import type { CSSProperties } from "react";
import { languageOptions, type CardLanguage } from "@/content/card-language";
import { fullName, identity } from "@/content/identity";

const entrances = [
  "translate3d(-180px, 0, 0)",
  "translate3d(180px, 0, 0)",
  "translate3d(0, -125px, 0)",
  "translate3d(0, 125px, 0)",
  "translate3d(0, 0, -260px)",
  "translate3d(0, 0, 160px) scale(.82)",
];

function AnimatedWordWall() {
  return (
    <div className="word-wall" aria-hidden="true">
      {identity.wordWall.map((words, rowIndex) => (
        <div className="word-row" key={rowIndex}>
          <div className="word-track">
            {[0, 1, 2].map(copy => (
              <div className="word-group" key={copy}>
                <div className="word-cycle-floor">
                  {words.map(word => <span key={word}>{word}</span>)}
                </div>
                <div className="word-group-labels">
                  {words.map((word, wordIndex) => {
                    const style = {
                      "--word-entrance": entrances[(wordIndex + rowIndex * 2) % entrances.length],
                      "--entrance-delay": `${rowIndex * 25 + wordIndex / words.length * 140}ms`,
                    } as CSSProperties;

                    return (
                      <Fragment key={word}>
                        <span className="word-position" style={style}>
                          <span className="word-label">{word}</span>
                        </span>
                        <span className="word-separator">•</span>
                      </Fragment>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

type ProfileHeaderProps = {
  language: CardLanguage;
  role: string;
  onSelectLanguage: (language: CardLanguage) => void;
};

export function ProfileHeader({ language, role, onSelectLanguage }: ProfileHeaderProps) {
  const schoolDivider = role.lastIndexOf(" · ");

  return (
    <header className="identity">
      <div className="language-toggle" role="group" aria-label="Language">
        {languageOptions.map(({ code, label }) => (
          <button key={code} type="button" lang={code} aria-pressed={language === code} onClick={() => onSelectLanguage(code)}>
            {label}
          </button>
        ))}
      </div>
      <label className="word-motion-toggle" title="Pause or resume background animation">
        <input type="checkbox" aria-label="Pause background animation" />
        <span className="word-motion-icon" aria-hidden="true" />
        <span className="word-motion-label" aria-hidden="true">
          <span>Pause</span>
          <span>Resume</span>
        </span>
      </label>
      <AnimatedWordWall />
      <div className="identity-content appear">
        {/* The portrait is a small, pre-optimized asset. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="portrait"
          src={identity.photo.src}
          alt={identity.photo.alt}
          width={144}
          height={144}
          fetchPriority="high"
        />
        <h1>{fullName}</h1>
        <p className="role-line" lang={language}>
          {role.slice(0, schoolDivider)}
          <span className="role-divider">{" · "}</span>
          <span className="role-school">{role.slice(schoolDivider + 3)}</span>
        </p>
        <span className="name-rule" aria-hidden="true" />
      </div>
    </header>
  );
}
