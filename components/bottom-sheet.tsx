import { useId, useRef, type PointerEvent, type ReactNode, type RefObject, type TouchEvent } from "react";

const dismissDistance = 60;

export function openSheet(trigger: HTMLButtonElement, sheet: HTMLDialogElement | null) {
  if (!sheet || sheet.open) return;
  trigger.focus({ preventScroll: true });
  sheet.showModal();
  sheet.querySelector(".sheet-content")?.scrollTo(0, 0);
}

export async function dismissSheet(sheet: HTMLDialogElement | null) {
  if (!sheet?.open || sheet.hasAttribute("data-closing")) return;

  // Continue from the current position if the sheet is opening or settling after a drag.
  const style = getComputedStyle(sheet);
  sheet.style.setProperty("--sheet-exit-from", style.transform);
  sheet.style.setProperty("--sheet-exit-opacity", style.opacity);
  sheet.setAttribute("data-closing", "");
  const exit = sheet.getAnimations().find(animation =>
    animation instanceof CSSAnimation && animation.animationName === "sheet-exit");
  if (exit) await exit.finished.catch(() => {});
  sheet.close();
  sheet.removeAttribute("data-closing");
  sheet.style.removeProperty("--sheet-exit-from");
  sheet.style.removeProperty("--sheet-exit-opacity");
}

export function BottomSheet({ dialogRef, title, closeLabel, backLabel, children }: {
  dialogRef: RefObject<HTMLDialogElement | null>;
  title: string;
  closeLabel: string;
  backLabel?: string;
  children: ReactNode;
}) {
  const headingId = useId();
  const contentRef = useRef<HTMLDivElement>(null);
  const pointerStart = useRef<number | null>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  function resetDrag() {
    pointerStart.current = null;
    dialogRef.current?.removeAttribute("data-dragging");
    dialogRef.current?.style.removeProperty("--sheet-drag");
  }

  function startDrag(event: PointerEvent<HTMLDivElement>) {
    if (event.button !== 0) return;
    pointerStart.current = event.clientY;
    dialogRef.current?.setAttribute("data-dragging", "");
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function moveDrag(event: PointerEvent<HTMLDivElement>) {
    if (pointerStart.current === null) return;
    const distance = Math.max(0, event.clientY - pointerStart.current);
    dialogRef.current?.style.setProperty("--sheet-drag", `${distance}px`);
  }

  function endDrag(event: PointerEvent<HTMLDivElement>) {
    const start = pointerStart.current;
    if (start !== null && event.clientY - start > dismissDistance) {
      void dismissSheet(dialogRef.current);
    } else {
      resetDrag();
    }
  }

  function startSwipe(event: TouchEvent<HTMLDialogElement>) {
    touchStart.current = null;
    if (window.matchMedia("(min-width: 60rem)").matches ||
      (contentRef.current?.scrollTop ?? 0) > 0 || event.touches.length !== 1 ||
      (event.target instanceof Element && event.target.closest(".sheet-grip"))) return;
    const touch = event.touches[0];
    touchStart.current = { x: touch.clientX, y: touch.clientY };
  }

  function endSwipe(event: TouchEvent<HTMLDialogElement>) {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start || (contentRef.current?.scrollTop ?? 0) > 0) return;
    const touch = event.changedTouches[0];
    const down = touch.clientY - start.y;
    if (down > dismissDistance && down > Math.abs(touch.clientX - start.x)) {
      void dismissSheet(event.currentTarget);
    }
  }

  return (
    <dialog
      ref={dialogRef}
      className="bottom-sheet"
      aria-labelledby={headingId}
      onClose={resetDrag}
      onCancel={event => {
        event.preventDefault();
        void dismissSheet(event.currentTarget);
      }}
      onTouchStart={startSwipe}
      onTouchEnd={endSwipe}
      onTouchCancel={() => { touchStart.current = null; }}
      onClickCapture={event => {
        if (!event.currentTarget.hasAttribute("data-closing")) return;
        event.preventDefault();
        event.stopPropagation();
      }}
      onClick={event => {
        if (event.target !== event.currentTarget) return;
        const { top, right, bottom, left } = event.currentTarget.getBoundingClientRect();
        if (event.clientY < top || event.clientY > bottom || event.clientX < left || event.clientX > right) {
          void dismissSheet(event.currentTarget);
        }
      }}
    >
      <div
        className="sheet-grip"
        aria-hidden="true"
        onPointerDown={startDrag}
        onPointerMove={moveDrag}
        onPointerUp={endDrag}
        onLostPointerCapture={() => {
          if (!dialogRef.current?.hasAttribute("data-closing")) resetDrag();
        }}
      />
      <div className="sheet-header">
        {backLabel && (
          <button type="button" className="sheet-back" aria-label={backLabel} onClick={() => void dismissSheet(dialogRef.current)}>
            <span aria-hidden="true" />
          </button>
        )}
        <h2 id={headingId}>{title}</h2>
        <button type="button" className="sheet-close" aria-label={closeLabel} onClick={() => void dismissSheet(dialogRef.current)}>
          <span aria-hidden="true" />
        </button>
      </div>
      <div className="sheet-content" ref={contentRef}>{children}</div>
    </dialog>
  );
}
