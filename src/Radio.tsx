import type { InputHTMLAttributes, ReactNode } from "react";
import { cn } from "./cn.js";

type Props = Omit<InputHTMLAttributes<HTMLInputElement>, "type"> & {
  children?: ReactNode;
};

export function Radio({ children, className, ...rest }: Props) {
  return (
    <label className="vp-control">
      <input type="radio" className={cn("vp-radio", className)} {...rest} />
      {children != null && <span>{children}</span>}
    </label>
  );
}
