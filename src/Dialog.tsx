"use client";

import { useId, useLayoutEffect, useRef, type DialogHTMLAttributes, type ReactNode } from "react";
import { cn } from "./cn.js";

type Props = Omit<
  DialogHTMLAttributes<HTMLDialogElement>,
  "open" | "onClose" | "onClick" | "onPointerDown" | "title"
> & {
  open: boolean;
  /** The person closed it. Set `open` to false here. */
  onClose: () => void;
  /** Its heading, which also names it for screen readers. */
  title: ReactNode;
  /** The name of the × button for screen readers. */
  closeLabel?: string;
  /** Leave it off when there is a form inside: one stray click would lose what was typed. */
  closeOnOutsideClick?: boolean;
};

/** A window over the page. Its contents stay mounted while it is closed, so a form keeps what was
    typed. To start afresh each time, render it only while it is open. */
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
  const pressedOutside = useRef(false);
  const titleId = useId();

  // close() gives the focus back to what opened the dialog, but only while the dialog is still in
  // the page. When React removes it, a layout effect's cleanup runs in time and useEffect's does not.
  useLayoutEffect(() => {
    const dialog = ref.current;
    if (!open || !dialog) return;
    dialog.showModal();
    // Ready to type. Not on a phone, where the keyboard would cover the form before it is read.
    if (matchMedia("(pointer: fine)").matches) focusFirstField(dialog);
    return () => dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      className={cn("vp-dialog", className)}
      // For Escape, which closes it without asking. It also runs after `open` turns false, and when
      // a dialog inside this one closes, because React passes that event up. Neither of them counts.
      onClose={() => {
        if (open && !ref.current?.open) onClose();
      }}
      // Selecting text can start inside and end outside, which must not count as a click there.
      onPointerDown={(event) => {
        pressedOutside.current = event.target === event.currentTarget;
      }}
      onClick={(event) => {
        if (closeOnOutsideClick && pressedOutside.current && event.target === event.currentTarget)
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
function focusFirstField(dialog: HTMLDialogElement) {
  for (const field of dialog.querySelectorAll<HTMLElement>("input, select, textarea")) {
    field.focus();
    if (document.activeElement === field) return;
  }
}
