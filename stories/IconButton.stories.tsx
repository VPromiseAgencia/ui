import preview from "../.storybook/preview";
import { IconButton } from "../src/IconButton";
import { SocialIcon } from "../src/SocialIcon";

const meta = preview.meta({
  title: "Components/IconButton",
  component: IconButton,
  args: { "aria-label": "Twitch", children: <SocialIcon name="twitch" /> },
  argTypes: { children: { control: false } },
});

export const Default = meta.story();

export const Disabled = meta.story({ args: { disabled: true } });

/** Set `--vp-icon-size` to scale it. */
export const Small = meta.story({ args: { className: "[--vp-icon-size:48px]" } });
