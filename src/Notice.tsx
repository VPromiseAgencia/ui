import type { ComponentProps } from "react";
import { cn } from "./cn.js";

type Props = ComponentProps<"div"> & {
  /** `ok` and `error` say how something went, and screen readers announce them. */
  tone?: "info" | "ok" | "error";
};

/** A message in the page: what just happened, what went wrong, or what to know first. */
export function Notice({ tone = "info", className, ...rest }: Props) {
  return (
    <div role={ROLES[tone]} className={cn("vp-notice", `vp-notice--${tone}`, className)} {...rest} />
  );
}

const ROLES = { info: undefined, ok: "status", error: "alert" };
