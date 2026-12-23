import { useId, type SVGProps } from "react";
import { cn } from "./cn.js";

type Props = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** `color` is for dark backgrounds only: its centre is white. `mono` is white, or black inside `vp-light`. */
  variant?: "color" | "mono";
};

/** 64px tall by default. Set a height class such as `h-32` to scale it. */
export function Logo({ variant = "color", className, ...rest }: Props) {
  const ringId = useId();
  return (
    <svg
      viewBox="0 0 62.15 69.35"
      role="img"
      aria-label="VPromise"
      className={cn("vp-logo", className)}
      {...rest}
    >
      <mask id={ringId} maskUnits="userSpaceOnUse" {...RING_BOX}>
        <circle cx="30.33" cy="44.295" r="17.945" fill="#fff" stroke="#fff" {...THIN} />
        <circle cx="30.02" cy="44.024" r="17.535" fill="#000" stroke="#fff" {...THIN} />
      </mask>
      <rect
        {...RING_BOX}
        fill={variant === "mono" ? "currentColor" : "var(--color-blanco)"}
        mask={`url(#${ringId})`}
      />
      {SHAPES.map(([color, d, monoD = d], i) => {
        const ink = variant === "mono" ? "currentColor" : `var(--color-${color})`;
        return (
          <path
            key={d}
            fill={ink}
            d={variant === "mono" ? monoD : d}
            {...(i < 4 && { stroke: ink, ...THIN })}
          />
        );
      })}
    </svg>
  );
}

/* Redrawn from the 4x PNGs of the brand kit, which has no vector file: straight
   lines and smooth curves fitted to the edges, not a pixel trace. */

/* With graphics acceleration on, Chrome can draw rough, stepped edges, worst on the thin ring:
   - Its newer engine (Graphite) draws every <path> with only 4 samples per pixel, but a
     <circle> smoothly. So the ring is a circle with a second, slightly offset one cut out
     of it. Do not turn it back into a path.
   - Its older engine (Ganesh) does it to a whole layer that holds several complex strokes,
     or complex shapes over about 64 units. So every shape is under 64 units, only the first
     four have a stroke, and `.vp-logo` has its own layer.
   Check changes enlarged, in a Chrome that uses the graphics card. */
const RING_BOX = { x: 8, y: 22, width: 45, height: 45 };

/** Keeps shapes that taper to less than a pixel from breaking into dashes. Never scales. */
const THIN = { strokeWidth: 0.5, vectorEffect: "non-scaling-stroke" } as const;

/** Colour, path and, where it differs, the mono path. Back to front, overlapping so no seam shows.
    The first four get the `THIN` stroke. */
const SHAPES: Array<[color: string, d: string, monoD?: string]> = [
  // Line through the ring
  [
    "blanco",
    "M9.6 24.858L48 61.672L48 61.956L9.6 25.142Z",
  ],
  // Lower ribbon
  [
    "lila",
    "M5.328 33.8C5.448 39.172 6.194 44.546 8.062 49.572C9.434 53.262 11.41 56.762 14.14 59.6C16.372 61.916 19.106 63.792 22.11 64.93C25.206 66.106 28.588 66.498 31.898 66.234C36.024 65.906 40.034 64.556 43.67 62.696L44.382 62.332L46.364 61.094C43.736 63.35 40.674 65.072 37.4 66.2C34.186 67.306 30.77 67.84 27.382 67.706C23.866 67.564 20.378 66.704 17.148 65.294C13.692 63.786 10.53 61.65 7.81 59.032C5.298 56.612 3.164 53.782 1.72 50.606C0.652 48.26 -0.038 45.722 0.032 43.154C0.084 41.268 0.544 39.366 1.488 37.736C2.412 36.142 3.8 34.808 5.328 33.8Z",
  ],
  // Right ribbon
  [
    "rosa",
    "M28.862 16.316C30.626 15.688 32.976 15.572 34.74 16.024C38.908 16.062 43.128 16.688 46.984 18.276L49.208 19.336C52.332 20.986 55.124 23.594 56.906 26.728C58.76 29.98 59.524 33.802 59.392 37.544C59.222 42.29 57.608 46.91 55.176 51.002C52.296 55.85 48.272 59.958 43.618 63.176C46.746 58.404 49.308 53.164 50.448 47.552C51.276 43.466 51.352 39.182 50.304 35.15C49.386 31.618 47.604 28.28 45.182 25.592L42.786 23.23C38.8 19.798 33.908 17.624 28.862 16.316Z",
    // Mono leaves a gap on each side of the trail.
    "M28.862 16.316C30.626 15.688 32.976 15.572 34.74 16.024C38.832 16.062 42.952 16.664 46.762 18.182C45.334 19.78 43.942 21.4 42.59 23.06C38.624 19.724 33.834 17.604 28.862 16.316ZM49.402 19.448C52.488 21.118 55.196 23.694 56.934 26.774C58.784 30.052 59.54 33.9 59.386 37.664C59.194 42.408 57.562 47.018 55.118 51.1C52.242 55.904 48.242 59.978 43.618 63.176C46.74 58.412 49.302 53.18 50.442 47.576C51.268 43.522 51.352 39.274 50.336 35.272C49.45 31.79 47.734 28.494 45.358 25.8C46.63 23.636 47.992 21.524 49.402 19.448Z",
  ],
  // Upper ribbon
  [
    "morado-2",
    "M52.602 8.798C50.798 7.214 48.846 5.8 46.706 4.742C44.97 3.884 43.112 3.262 41.186 2.984C39.56 2.75 37.888 2.762 36.294 3.122C35.012 3.41 33.782 3.926 32.72 4.722C31.864 5.364 31.116 6.188 30.666 7.136C30.246 8.02 30.086 9.01 30.072 10.01C30.058 11.144 30.234 12.29 30.734 13.294C31.096 14.02 31.628 14.672 32.298 15.13C33.018 15.62 33.898 15.888 34.74 16.024C32.77 16.002 30.816 16.112 28.862 16.316C26.466 16.304 24.064 16.196 21.774 15.48C20.78 15.17 19.808 14.744 19.026 14.058C18.52 13.616 18.094 13.064 17.876 12.444C17.608 11.684 17.652 10.818 17.828 10.008C18.15 8.51 18.92 7.204 19.856 6.008C21.104 4.412 22.646 3.01 24.398 2.004C26.078 1.042 27.95 0.444 29.866 0.19C32.37 -0.14 34.946 0.122 37.442 0.63C40.228 1.196 42.914 2.07 45.4 3.398C48.038 4.808 50.452 6.732 52.602 8.798Z",
  ],
  // Compass with its trail and small stars
  [
    "blanco",
    "M30.55 41.214C32.784 37.444 35.244 33.802 37.826 30.246C40.514 26.546 43.338 22.94 46.358 19.504C48.806 16.716 51.384 14.04 53.97 11.374L54.224 11.564C52.186 14.456 50.096 17.322 48.14 20.268C46.684 22.458 45.302 24.694 44.012 26.982C42.346 29.936 40.834 32.978 39.384 36.044C37.854 39.282 36.394 42.546 35.072 45.882L39.58 53.666L31.39 49.928L23.604 54.44L26.738 46.298L22.02 36.906ZM17.36 31.09L19.79 29.888L18.64 32.386L19.754 34.806L17.326 33.692L14.904 34.822L16.028 32.378L14.892 29.956ZM5.232 21.33L9.328 21.45L10.04 25.48L5.944 25.37ZM47.49 61.362L51.572 61.714L52.05 65.782L47.97 65.432ZM8.74 21.276C10.716 19.1 13.068 17.28 15.68 15.972C13.446 17.628 11.354 19.484 9.518 21.58L9.322 21.806L8.538 21.498ZM5.952 24.92L6.64 25.346L6.476 25.598C4.8 28.194 3.5 30.996 2.502 33.902C2.994 30.81 4.15 27.832 5.794 25.174ZM51.426 61.566C53.756 59.218 55.7 56.526 57.304 53.652C56.112 56.888 54.222 59.834 51.812 62.326L51.604 62.542L51.214 61.78ZM47.936 64.644L48.278 65.4L48.032 65.572C45.496 67.368 42.65 68.672 39.636 69.386C42.486 68.192 45.202 66.684 47.694 64.822ZM10.01 17.02L11.748 18.558L11.976 18.928L12.86 20.896L11.344 19.552L11 19.224ZM2.032 27.804L4.416 28.022L4.848 28.234L6.61 29.234L4.464 29.04L3.98 28.906ZM51.544 58.378L53.77 59.064L54.194 59.366L55.738 60.732L53.652 60.086L53.148 59.792ZM44.144 64.722L45.318 66.534L45.514 67.026L45.846 69.214L44.734 67.498L44.494 67.036Z",
  ],
  // Star
  [
    "menta",
    "M53.374 2.61L55.904 8.202L62.18 8.212L56.436 10.75L56.366 16.886L53.836 11.298L47.578 11.274L53.3 8.746Z",
  ],
];
