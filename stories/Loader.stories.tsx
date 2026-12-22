import preview from "../.storybook/preview";
import { Loader } from "../src/Loader";

const meta = preview.meta({
  title: "Components/Loader",
  component: Loader,
  args: { className: "fixed inset-0" },
  argTypes: { progress: { control: { type: "range", min: 0, max: 100 } } },
  // In a frame of its own, so the docs page is not covered.
  parameters: { docs: { story: { inline: false, height: "420px" } } },
});

/** No `progress`: plays on a loop. */
export const Default = meta.story();

/** Drag `progress` in the controls to see each step. */
export const WithProgress = meta.story({ args: { progress: 70 } });
