import { cloneElement, isValidElement, useId, type ReactNode } from "react";
import { cn } from "./cn.js";

type Props = {
  label: ReactNode;
  /** A note under the control, such as the format it expects. */
  help?: ReactNode;
  /** What is wrong with the answer. Replaces `help` and turns the control red. */
  error?: ReactNode;
  className?: string;
  /** One control: `Input`, `Select`, `TextArea`, or a native element with their classes. */
  children: ReactNode;
};

/** A control with its name above it. With no note, `vp-label` on a `<label>` does the same. */
export function Field({ label, help, error, className, children }: Props) {
  const noteId = useId();
  const note = error || help;
  return (
    <div className={cn("vp-label", className)}>
      <label className="vp-label">
        <span>{label}</span>
        {isValidElement<ControlProps>(children)
          ? cloneElement(children, {
              "aria-describedby":
                cn(children.props["aria-describedby"], note ? noteId : null) || undefined,
              ...(error
                ? {
                    "aria-invalid": true,
                    className: cn(children.props.className, "vp-field--error"),
                  }
                : null),
            })
          : children}
      </label>
      {/* Outside the label, or screen readers would read it as part of the name. */}
      {note ? (
        <p id={noteId} className={cn("vp-help", error ? "vp-help--error" : null)}>
          {note}
        </p>
      ) : null}
    </div>
  );
}

type ControlProps = {
  className?: string;
  "aria-describedby"?: string;
  "aria-invalid"?: boolean;
};
