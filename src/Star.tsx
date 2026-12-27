import type { SVGProps } from "react";
import { cn } from "./cn.js";

type Props = Omit<SVGProps<SVGSVGElement>, "children">;

/** The brand's star, in the text's colour or in `color`. 24px by default; set a class such as
    `size-10` to scale it. */
export function Star({ className, ...rest }: Props) {
  return (
    <svg viewBox="0 0 67 66" aria-hidden="true" className={cn("vp-glyph", className)} {...rest}>
      <path d={STAR_PATH} />
    </svg>
  );
}

/** Drawn on a 67x66 canvas. */
export const STAR_PATH =
  "M33.5 66 39.48 38.89 67 33 39.48 27.11 33.5 0 27.52 27.11 0 33 27.52 38.89Z";
