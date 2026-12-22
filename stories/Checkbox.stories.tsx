import preview from "../.storybook/preview";
import { Checkbox } from "../src/Checkbox";

const meta = preview.meta({
  title: "Components/Checkbox",
  component: Checkbox,
  args: { children: "Acepto los términos" },
  argTypes: { children: { control: "text" } },
});

export const Default = meta.story();

export const Checked = meta.story({ args: { defaultChecked: true } });

export const Disabled = meta.story({ args: { disabled: true } });
