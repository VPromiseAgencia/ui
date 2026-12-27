import preview from "../.storybook/preview";
import { StarRule } from "../src/StarRule";

const meta = preview.meta({ title: "Components/StarRule", component: StarRule });

export const Default = meta.story();

/** Thicker lines and larger stars, for under a big heading. */
export const Large = meta.story({
  args: { className: "gap-6 *:size-6 before:h-1 after:h-1" },
});
