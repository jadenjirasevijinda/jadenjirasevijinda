import { useId, useRef, type PointerEvent, type ReactNode, type RefObject, type TouchEvent } from "react";

const dismissDistance = 60;

export function openSheet(trigger: HTMLButtonElement, sheet: HTMLDialogElement | null) {
  if (!sheet) return;
  trigger.focus({ preventScroll: true });
  sheet.showModal();
  sheet.querySelector(".sheet-content")?.scrollTo(0, 0);
}

export function BottomSheet({ dialogRef, title, closeLabel, children }: {
  dialogRef: RefObject<HTMLDialogElement | null>;
  title: string;
  closeLabel: string;
  children: ReactNode;
}) {
  const headingId = useId();
  const contentRef = useRef<HTMLDivElement>(null);
  const pointerStart = useRef<number | null>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  function resetDrag() {
    pointerStart.current = null;
    dialogRef.current?.style.removeProperty("--sheet-drag");
  }

  function startDrag(event: PointerEvent<HTMLDivElement>) {
    if (event.button !== 0) return;
    pointerStart.current = event.clientY;
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function moveDrag(event: PointerEvent<HTMLDivElement>) {
    if (pointerStart.current === null) return;
    const distance = Math.max(0, event.clientY - pointerStart.current);
    dialogRef.current?.style.setProperty("--sheet-drag", `${distance}px`);
  }

  function endDrag(event: PointerEvent<HTMLDivElement>) {
    const start = pointerStart.current;
    resetDrag();
    if (start !== null && event.clientY - start > dismissDistance) dialogRef.current?.close();
  }

  function startSwipe(event: TouchEvent<HTMLDialogElement>) {
    touchStart.current = null;
    if ((contentRef.current?.scrollTop ?? 0) > 0 || event.touches.length !== 1 ||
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
    if (down > dismissDistance && down > Math.abs(touch.clientX - start.x)) event.currentTarget.close();
  }

  return (
    <dialog
      ref={dialogRef}
      className="bottom-sheet"
      aria-labelledby={headingId}
      onClose={resetDrag}
      onTouchStart={startSwipe}
      onTouchEnd={endSwipe}
      onClick={event => {
        if (event.target !== event.currentTarget) return;
        const { top, right, bottom, left } = event.currentTarget.getBoundingClientRect();
        if (event.clientY < top || event.clientY > bottom || event.clientX < left || event.clientX > right) {
          event.currentTarget.close();
        }
      }}
    >
      <div
        className="sheet-grip"
        aria-hidden="true"
        onPointerDown={startDrag}
        onPointerMove={moveDrag}
        onPointerUp={endDrag}
        onLostPointerCapture={resetDrag}
      />
      <div className="sheet-header">
        <h2 id={headingId}>{title}</h2>
        <button type="button" className="sheet-close" aria-label={closeLabel} onClick={() => dialogRef.current?.close()}>
          <span aria-hidden="true" />
        </button>
      </div>
      <div className="sheet-content" ref={contentRef}>{children}</div>
    </dialog>
  );
}
