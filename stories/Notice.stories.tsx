import preview from "../.storybook/preview";
import { Notice } from "../src/Notice";

const meta = preview.meta({
  title: "Components/Notice",
  component: Notice,
  args: { children: "Revisa tus datos antes de enviarlos." },
  argTypes: { children: { control: "text" } },
});

export const Info = meta.story();

export const Ok = meta.story({ args: { tone: "ok", children: "Guardamos tus cambios." } });

export const Error = meta.story({
  args: { tone: "error", children: "No pudimos cobrar la tarjeta. Prueba con otra." },
});
