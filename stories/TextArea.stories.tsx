import preview from "../.storybook/preview";
import { TextArea } from "../src/TextArea";

const meta = preview.meta({
  title: "Components/TextArea",
  component: TextArea,
  args: { "aria-label": "Mensaje", placeholder: "Escribe tu texto aquí" },
});

export const Default = meta.story();

export const Filled = meta.story({ args: { defaultValue: "Hola, VPromise" } });

export const Error = meta.story({ args: { error: true, defaultValue: "Hola, VPromise" } });

export const Disabled = meta.story({ args: { disabled: true } });
