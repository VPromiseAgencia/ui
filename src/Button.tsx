import type { ButtonHTMLAttributes } from "react";
import { cn } from "./cn.js";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  /** `outline` is the Figma button: gradient stroke that fills on hover. `primary` stays filled. */
  variant?: "outline" | "primary";
  /** Figma Grande / Mediano / Pequeño, plus `xs` for dense app screens. */
  size?: "lg" | "md" | "sm" | "xs";
};

export function Button({ variant = "outline", size = "sm", className, ...rest }: Props) {
  return (
    <button
      className={cn("vp-btn", `vp-btn--${size}`, `vp-btn--${variant}`, className)}
      {...rest}
    />
  );
}
