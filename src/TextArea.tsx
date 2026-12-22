import type { TextareaHTMLAttributes } from "react";
import { cn } from "./cn.js";

type Props = TextareaHTMLAttributes<HTMLTextAreaElement> & { error?: boolean };

export function TextArea({ error, className, ...rest }: Props) {
  return (
    <textarea
      className={cn("vp-field", "vp-textarea", error && "vp-field--error", className)}
      aria-invalid={error || undefined}
      {...rest}
    />
  );
}
