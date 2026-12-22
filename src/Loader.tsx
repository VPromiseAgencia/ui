import type { CSSProperties, HTMLAttributes } from "react";
import { cn } from "./cn.js";

type Props = Omit<HTMLAttributes<HTMLDivElement>, "children"> & {
  /** Real progress, 0 to 100. Leave it out and the animation plays on a loop. */
  progress?: number;
};

/** Loading screen. Fills its parent; add `fixed inset-0` to cover the whole screen. */
export function Loader({ progress, className, style, ...rest }: Props) {
  // Whole numbers only: between two the status texts are mid cross-fade.
  const value =
    progress === undefined ? undefined : Math.floor(Math.min(100, Math.max(0, progress)));

  return (
    <div
      role="progressbar"
      aria-label="Cargando"
      aria-valuenow={value}
      className={cn("vp-loader", value === undefined && "vp-loader--auto", className)}
      style={value === undefined ? style : vars({ "--vp-progress": value }, style)}
      {...rest}
    >
      {DOTS.map((dot, i) => (
        <i key={i} className="vp-loader__dot" style={dot} />
      ))}
      <div className="vp-loader__stars">
        {STARS.map((s) => (
          <div
            key={s.at}
            className="vp-loader__star"
            style={{ animationDuration: `${s.float}s`, animationDelay: `${s.delay}s` }}
          >
            <svg
              width={s.size}
              height={s.size}
              viewBox="0 0 67 66"
              style={vars(
                { "--at": s.at, "--star": s.color, "--glow": s.glow },
                {
                  animationDuration: `${s.spin}s`,
                  animationDirection: s.reverse ? "reverse" : undefined,
                },
              )}
            >
              <path d="M33.5 66 39.48 38.89 67 33 39.48 27.11 33.5 0 27.52 27.11 0 33 27.52 38.89Z" />
            </svg>
          </div>
        ))}
      </div>
      <div className="vp-loader__bar" />
      <div className="vp-loader__status">
        {STATUSES.map(([from, to, text]) => (
          <span key={text} style={vars({ "--from": from, "--to": to })}>
            {text}
          </span>
        ))}
      </div>
    </div>
  );
}

/** React's style type has no room for custom properties. */
function vars(custom: Record<`--${string}`, string | number>, style?: CSSProperties) {
  return { ...custom, ...style } as CSSProperties;
}

/** `at` is the progress at which the star is fully lit. Times are in seconds. */
const STARS = [
  { at: 52, size: 26, color: "var(--color-morado-2)", glow: "#7a5fde", float: 2.9, delay: 0, spin: 16 },
  { at: 59, size: 15, color: "#c4a2ff", glow: "#9b7ffe", float: 3.4, delay: 0.7, spin: 21, reverse: true },
  { at: 66, size: 38, color: "var(--color-rosa)", glow: "#cc88ee", float: 2.6, delay: 1.2, spin: 12 },
  { at: 73, size: 52, color: "#d8a0ff", glow: "#bb70ee", float: 3.1, delay: 0.3, spin: 18, reverse: true },
  { at: 80, size: 34, color: "var(--color-lila)", glow: "#8890ee", float: 2.8, delay: 0.9, spin: 14 },
  { at: 87, size: 16, color: "var(--color-menta)", glow: "#50c8ff", float: 3.6, delay: 0.4, spin: 22, reverse: true },
  { at: 94, size: 26, color: "#b4eeff", glow: "#82e1ff", float: 2.7, delay: 1, spin: 17 },
];

/** Each text shows from the first number up to, not including, the second. */
const STATUSES: Array<[from: number, to: number, text: string]> = [
  [0, 25, "Inicializando"],
  [25, 54, "Cargando recursos"],
  [54, 78, "Calibrando sistemas"],
  [78, 96, "Casi listo"],
  [96, 100, "Iniciando"],
  [100, 101, "Bienvenido..."],
];

/** Background stars. Scattered by a fixed formula, not Math.random, so the server and browser agree. */
const DOTS = Array.from({ length: 75 }, (_, i): CSSProperties => {
  const next = (n: number) => (n * 9301 + 49297) % 233280;
  const x = next(i);
  const y = next(x);
  const size = next(y);
  // The original also drew an opacity from this sequence.
  const duration = next(next(size));
  const part = (n: number, scale: number) => +((n / 233280) * scale).toFixed(2);
  return {
    left: `${part(x, 100)}%`,
    top: `${part(y, 100)}%`,
    width: 0.4 + part(size, 1.8),
    height: 0.4 + part(size, 1.8),
    background: `var(--color-${["morado-2", "rosa", "lila", "menta"][i % 4]})`,
    animationDuration: `${2 + part(duration, 3)}s`,
    animationDelay: `-${part(x, 5)}s`,
  };
});
