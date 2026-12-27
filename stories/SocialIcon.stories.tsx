import preview from "../.storybook/preview";
import { SocialIcon } from "../src/SocialIcon";

const meta = preview.meta({
  title: "Components/SocialIcon",
  component: SocialIcon,
  args: { name: "twitch" },
});

/** For dark backgrounds. On light ones use `mono`. */
export const Color = meta.story();

/** Takes the colour of the text around it. */
export const Mono = meta.story({ args: { variant: "mono" } });

export const All = meta.story({
  render: (args) => (
    <div className="flex flex-wrap gap-6">
      {(["discord", "instagram", "tiktok", "twitch", "x", "youtube"] as const).map((name) => (
        <SocialIcon key={name} {...args} name={name} />
      ))}
    </div>
  ),
});

/** On a link, `vp-icon` makes it the Figma badge. */
export const Link = meta.story({
  parameters: { docs: { source: { type: "dynamic" } } },
  render: (args) => (
    <a href="https://www.twitch.tv" aria-label="VPromise en Twitch" className="vp-icon">
      <SocialIcon {...args} />
    </a>
  ),
});
