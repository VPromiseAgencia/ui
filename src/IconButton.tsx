import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "./cn.js";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  /** Required: the icon alone gives screen readers nothing to announce. */
  "aria-label": string;
  /** A gradient-filled SVG, drawn with `<path>` so hover can recolour it. */
  children: ReactNode;
};

/** Figma "Icono". For a link, put the `vp-icon` class on the anchor. */
export function IconButton({ className, ...rest }: Props) {
  return <button className={cn("vp-icon", className)} {...rest} />;
}
