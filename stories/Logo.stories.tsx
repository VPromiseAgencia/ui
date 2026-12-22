import preview from "../.storybook/preview";
import { Logo } from "../src/Logo";

const meta = preview.meta({
  title: "Components/Logo",
  component: Logo,
  args: { className: "h-60" },
});

/** For dark backgrounds only: the centre is white. On light ones use `mono`. */
export const Color = meta.story();

/** White, or black inside `vp-light`. */
export const Mono = meta.story({ args: { variant: "mono" } });

export const MonoOnLight = meta.story({
  args: { variant: "mono" },
  globals: { surface: "light" },
});
