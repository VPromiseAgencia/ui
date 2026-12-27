import type { HTMLAttributes } from "react";
import { cn } from "./cn.js";
import { Star } from "./Star.js";

type Props = Omit<HTMLAttributes<HTMLDivElement>, "children">;

/** The line with four stars that goes under a heading or between two sections. Scale the stars with
    `*:size-6` and the lines with `before:h-1 after:h-1`. */
export function StarRule({ className, ...rest }: Props) {
  return (
    <div aria-hidden="true" className={cn("vp-star-rule", className)} {...rest}>
      {["morado-2", "rosa", "lila", "menta"].map((tint) => (
        <Star key={tint} color={`var(--color-${tint})`} />
      ))}
    </div>
  );
}
