"use client";

import Image from "next/image";
import { useEffect, useId, useRef, type CSSProperties } from "react";

type AnimatedSignatureProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export function AnimatedSignature({ src, alt, width, height }: AnimatedSignatureProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const maskId = useId();
  const hasStrokeMask = src === "/media/jaden-signature.png";

  useEffect(() => {
    const frame = frameRef.current;
    const image = imageRef.current;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!frame || !image || !("IntersectionObserver" in window)) return;

    let disposed = false;
    const observer = new IntersectionObserver(async ([entry]) => {
      if (!entry?.isIntersecting || entry.intersectionRatio < 0.35) return;
      observer.disconnect();

      try {
        await image.decode();
      } catch {
        return;
      }

      if (disposed || frame.dataset.signatureState === "hidden") return;
      if (!reducedMotion.matches) image.dataset.revealed = "true";
      frame.dataset.signatureState = "shown";
    }, { threshold: 0.35 });

    const hideForCaptureShortcut = (event: KeyboardEvent) => {
      const heldModifiers = Number(event.metaKey) + Number(event.ctrlKey) + Number(event.altKey) + Number(event.shiftKey);
      const hasModifierChord = heldModifiers >= 2 && !event.getModifierState("AltGraph");
      if (hasModifierChord || event.key === "PrintScreen") {
        frame.dataset.signatureState = "hidden";
        observer.disconnect();
      }
    };

    observer.observe(image);
    window.addEventListener("keydown", hideForCaptureShortcut);
    return () => {
      disposed = true;
      observer.disconnect();
      window.removeEventListener("keydown", hideForCaptureShortcut);
    };
  }, []);

  return (
    <div
      className="signature-window"
      ref={frameRef}
      onAnimationEnd={event => {
        if (event.target === event.currentTarget && event.animationName === "signature-fade") {
          event.currentTarget.dataset.signatureState = "hidden";
        }
      }}
    >
      <Image
        ref={imageRef}
        className="signature"
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes="112px"
        draggable={false}
        onContextMenu={event => event.preventDefault()}
        style={hasStrokeMask ? { "--signature-mask": `url("#${maskId}")` } as CSSProperties : undefined}
      />
      {hasStrokeMask && (
        <svg className="signature-stroke-mask" width="0" height="0" aria-hidden="true" focusable="false">
          <defs>
            <mask id={maskId} maskContentUnits="objectBoundingBox">
              {/* These paths reveal the original PNG in pen order at its native aspect ratio. */}
              <g transform={`scale(${1 / width} ${1 / height})`}>
                <g fill="none" stroke="white" strokeWidth="86" strokeLinecap="round" strokeLinejoin="round">
                  <path
                    className="signature-stroke signature-stroke-initial"
                    pathLength="1"
                    d="M448 286 C450 457 478 684 518 801 C411 711 342 632 228 593 C152 567 100 547 57 529 C243 451 520 449 750 441 S1240 424 1536 415"
                  />
                  <path
                    className="signature-stroke signature-stroke-script"
                    pathLength="1"
                    d="M590 332 C555 357 528 399 537 414 C622 394 756 289 849 277 C818 331 744 367 726 410 C811 373 977 278 1066 259 C1027 313 947 366 930 405 C1009 367 1167 295 1263 272 C1229 321 1152 382 1124 416 C1207 393 1357 322 1439 301 C1399 409 1299 572 1237 670 C1161 779 1064 846 1017 831 C979 819 982 746 988 705"
                  />
                </g>
                <circle
                  className="signature-stroke-dot"
                  cx="1390"
                  cy="181"
                  r="44"
                  fill="white"
                  onAnimationEnd={() => {
                    if (imageRef.current) imageRef.current.dataset.revealed = "complete";
                  }}
                />
              </g>
            </mask>
          </defs>
        </svg>
      )}
    </div>
  );
}
