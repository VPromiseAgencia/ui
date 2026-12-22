import type { InputHTMLAttributes, ReactNode } from "react";
import { cn } from "./cn.js";

type Props = Omit<InputHTMLAttributes<HTMLInputElement>, "type"> & {
  children?: ReactNode;
};

export function Checkbox({ children, className, ...rest }: Props) {
  return (
    <label className="vp-control">
      <input type="checkbox" className={cn("vp-check", className)} {...rest} />
      {children != null && <span>{children}</span>}
    </label>
  );
}
