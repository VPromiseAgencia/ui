import type { AnchorHTMLAttributes } from "react";
import { cn } from "./cn.js";

type Props = AnchorHTMLAttributes<HTMLAnchorElement>;

/** Put it first in the page. It shows on the first Tab, and lets people who use the keyboard jump
    past the menu to the element with the `id` in `href`. */
export function SkipLink({
  href = "#contenido",
  className,
  children = "Saltar al contenido",
  ...rest
}: Props) {
  return (
    <a href={href} className={cn("vp-skip-link", className)} {...rest}>
      {children}
    </a>
  );
}
