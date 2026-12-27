import preview from "../.storybook/preview";
import { Field } from "../src/Field";
import { Input } from "../src/Input";

const meta = preview.meta({
  title: "Components/Field",
  component: Field,
  args: { label: "Correo", children: <Input type="email" placeholder="nombre@correo.com" /> },
  argTypes: {
    label: { control: "text" },
    help: { control: "text" },
    error: { control: "text" },
    children: { control: false },
  },
});

export const Default = meta.story();

export const Help = meta.story({ args: { help: "Te escribimos solo por tu pedido." } });

/** The error takes the place of the help text. */
export const Error = meta.story({
  args: {
    help: "Te escribimos solo por tu pedido.",
    error: "Falta la @ en el correo.",
    children: <Input type="email" defaultValue="nombre.correo.com" />,
  },
});

export const Compact = meta.story({
  args: { className: "vp-compact max-w-sm", help: "Te escribimos solo por tu pedido." },
});
