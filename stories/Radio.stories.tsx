import preview from "../.storybook/preview";
import { Radio } from "../src/Radio";

const meta = preview.meta({
  title: "Components/Radio",
  component: Radio,
  args: { children: "Recogida" },
  argTypes: { children: { control: "text" } },
});

export const Default = meta.story();

/** Radios that share a `name` form a group. */
export const Group = meta.story({
  parameters: { docs: { source: { type: "dynamic" } } },
  render: () => (
    <div className="flex flex-col items-start gap-4">
      <Radio name="entrega" defaultChecked>Recogida</Radio>
      <Radio name="entrega">Envío</Radio>
      <Radio name="entrega" disabled>Digital</Radio>
    </div>
  ),
});

export const Disabled = meta.story({ args: { disabled: true } });
