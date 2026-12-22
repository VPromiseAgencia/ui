import preview from "../.storybook/preview";
import { Input } from "../src/Input";

const meta = preview.meta({
  title: "Components/Input",
  component: Input,
  args: { "aria-label": "Mensaje", placeholder: "Escribe tu texto aquí" },
});

export const Default = meta.story();

export const Filled = meta.story({ args: { defaultValue: "Hola, VPromise" } });

export const Error = meta.story({ args: { error: true, defaultValue: "Hola, VPromise" } });

export const Disabled = meta.story({ args: { disabled: true } });
