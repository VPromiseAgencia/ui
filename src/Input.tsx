import type { InputHTMLAttributes } from "react";
import { cn } from "./cn.js";

type Props = InputHTMLAttributes<HTMLInputElement> & { error?: boolean };

export function Input({ error, className, ...rest }: Props) {
  return (
    <input
      className={cn("vp-field", "vp-input", error && "vp-field--error", className)}
      aria-invalid={error || undefined}
      {...rest}
    />
  );
}
