import type { SelectHTMLAttributes } from "react";
import { cn } from "./cn.js";

type Props = SelectHTMLAttributes<HTMLSelectElement> & { error?: boolean };

// A native <select>, so keyboard and screen reader support come for free. It
// does not cover Figma's multi-select and suggestion variants.
export function Select({ error, className, children, ...rest }: Props) {
  return (
    <select
      className={cn("vp-field", "vp-select", error && "vp-field--error", className)}
      aria-invalid={error || undefined}
      {...rest}
    >
      {children}
    </select>
  );
}
