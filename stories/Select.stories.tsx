import preview from "../.storybook/preview";
import { Select } from "../src/Select";

const meta = preview.meta({
  title: "Components/Select",
  component: Select,
  args: {
    "aria-label": "Categoría",
    defaultValue: "",
    children: (
      <>
        <option value="" disabled>
          Seleccionar
        </option>
        <option>VTuber</option>
        <option>Ilustrador</option>
        <option>Editor</option>
      </>
    ),
  },
  argTypes: { children: { control: false } },
});

/** An option with an empty value works as the placeholder. */
export const Default = meta.story();

export const Filled = meta.story({ args: { defaultValue: "VTuber" } });

export const Error = meta.story({ args: { error: true } });

export const Disabled = meta.story({ args: { disabled: true } });
