import preview from "../.storybook/preview";
import { IconButton } from "../src/IconButton";

/** Path from simple-icons (CC0-1.0). */
const twitch = (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <linearGradient id="twitch" x1="0" y1="1" x2="1" y2="0">
      <stop offset="0%" stopColor="var(--color-menta)" />
      <stop offset="55%" stopColor="var(--color-rosa)" />
      <stop offset="100%" stopColor="var(--color-morado-2)" />
    </linearGradient>
    <path
      fill="url(#twitch)"
      d="M11.571 4.714h1.715v5.143H11.57zm4.715 0H18v5.143h-1.714zM6 0L1.714 4.286v15.428h5.143V24l4.286-4.286h3.428L22.286 12V0zm14.571 11.143l-3.428 3.428h-3.429l-3 3v-3H6.857V1.714h13.714Z"
    />
  </svg>
);

const meta = preview.meta({
  title: "Components/IconButton",
  component: IconButton,
  args: { "aria-label": "Twitch", children: twitch },
  argTypes: { children: { control: false } },
});

export const Default = meta.story();

export const Disabled = meta.story({ args: { disabled: true } });

/** Set `--vp-icon-size` to scale it. */
export const Small = meta.story({ args: { className: "[--vp-icon-size:48px]" } });
