import preview from "../.storybook/preview";
import { Button } from "../src/Button";

const meta = preview.meta({
  title: "Components/Button",
  component: Button,
  args: { children: "Contactar" },
});

export const Outline = meta.story();

export const Primary = meta.story({ args: { variant: "primary" } });

export const Disabled = meta.story({ args: { disabled: true } });

export const Sizes = meta.story({
  render: (args) => (
    <div className="flex flex-wrap items-center gap-6">
      <Button {...args} size="lg">Grande</Button>
      <Button {...args} size="md">Mediano</Button>
      <Button {...args} size="sm">Pequeño</Button>
      <Button {...args} size="xs">Extra pequeño</Button>
    </div>
  ),
});

/** For a link, put the classes on the anchor. */
export const Link = meta.story({
  parameters: { docs: { source: { type: "dynamic" } } },
  render: () => (
    <a href="https://github.com/VPromiseAgencia/ui" className="vp-btn vp-btn--sm vp-btn--outline">
      Ver más
    </a>
  ),
});
