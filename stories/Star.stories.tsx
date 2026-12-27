import preview from "../.storybook/preview";
import { Star } from "../src/Star";

const meta = preview.meta({
  title: "Components/Star",
  component: Star,
  argTypes: { color: { control: "text" } },
});

export const Default = meta.story();

export const Coloured = meta.story({
  args: { color: "var(--color-menta)", className: "size-16" },
});
