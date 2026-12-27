"use client";

import { useId, useLayoutEffect, useRef, type DialogHTMLAttributes, type ReactNode } from "react";
import { cn } from "./cn.js";

type Props = Omit<
  DialogHTMLAttributes<HTMLDialogElement>,
  | "open"
  | "onCancel"
  | "onClose"
  | "onClick"
  | "onFocus"
  | "onPointerDown"
  | "onPointerUp"
  | "title"
> & {
  open: boolean;
  /** Runs on ×, on Escape and, if allowed, on a click outside. The dialog stays until you set
      `open` to false, so you can ask first. */
  onClose: () => void;
  /** Its heading, which also names it for screen readers. */
  title: ReactNode;
  /** The name of the × button for screen readers. */
  closeLabel?: string;
  /** Leave it off when there is a form inside: one stray click would lose what was typed. */
  closeOnOutsideClick?: boolean;
};

/** A window over the page. Its contents stay mounted while it is closed, so a form keeps what was
    typed. To start afresh each time, render it only while it is open.

    With a mouse, it opens in the first field. To open on another field or on a button, give that
    one `data-autofocus`: React's `autoFocus` does nothing inside a dialog that is still closed. */
export function Dialog({
  open,
  onClose,
  title,
  closeLabel = "Cerrar",
  closeOnOutsideClick,
  className,
  children,
  ...rest
}: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  // Not the same as `open`: React also closes it, with the cleanup below, while that part of the
  // page is hidden or something in it is loading.
  const shown = useRef(false);
  const focused = useRef<HTMLElement>(null);
  const clickedOutside = useRef(false);
  const titleId = useId();

  // close() gives the focus back to what opened the dialog, but only while the dialog is still in
  // the page. When React removes it, a layout effect's cleanup runs in time and useEffect's does not.
  useLayoutEffect(() => {
    const dialog = ref.current;
    if (!open || !dialog) return;
    dialog.showModal();
    shown.current = true;
    // React writes `data-autofocus={false}` into the page as "false".
    const chosen = '[autofocus], [data-autofocus]:not([data-autofocus="false"])';
    // Ready to type. Not on a phone, where the keyboard would cover the form before it is read.
    if (!focusFirst(dialog, chosen) && matchMedia("(pointer: fine)").matches)
      focusFirst(dialog, "input, select, textarea");
    return () => {
      shown.current = false;
      dialog.close();
    };
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      className={cn("vp-dialog", className)}
      onFocus={(event) => {
        focused.current = event.target;
      }}
      // Escape. The next two check the target because these events also arrive from a dialog inside
      // this one, and from a file picker that was closed without choosing.
      onCancel={(event) => {
        if (event.target !== event.currentTarget || !event.cancelable) return;
        event.preventDefault();
        onClose();
      }}
      // Chrome does not always ask: a second Escape in a row just closes it. Only `open` decides,
      // so put it back as it was, and then ask. Our own close() also ends up here, a moment later,
      // when the dialog can already be open again.
      onClose={(event) => {
        const dialog = event.currentTarget;
        if (event.target !== dialog || !shown.current || dialog.open) return;
        const before = focused.current;
        dialog.showModal();
        before?.focus();
        onClose();
      }}
      // Selecting text can start or end outside. Only doing both there counts as a click.
      onPointerDown={(event) => {
        clickedOutside.current = event.target === event.currentTarget;
      }}
      onPointerUp={(event) => {
        if (event.target !== event.currentTarget) clickedOutside.current = false;
      }}
      onClick={(event) => {
        if (closeOnOutsideClick && clickedOutside.current && event.target === event.currentTarget)
          onClose();
      }}
      {...rest}
    >
      <div className="vp-dialog__body">
        <div className="vp-dialog__header">
          <h2 id={titleId} className="vp-dialog__title">
            {title}
          </h2>
          <button
            type="button"
            aria-label={closeLabel}
            className="vp-dialog__close"
            onClick={() => onClose()}
          >
            <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
              <path d="M4 4l12 12M16 4L4 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}

/** Tries each in turn, because a hidden or disabled one cannot take the focus. */
function focusFirst(dialog: HTMLDialogElement, selector: string) {
  for (const element of dialog.querySelectorAll<HTMLElement>(selector)) {
    element.focus();
    if (document.activeElement === element) return true;
  }
  return false;
}
