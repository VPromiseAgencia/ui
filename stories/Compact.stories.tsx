import preview from "../.storybook/preview";
import { Button } from "../src/Button";
import { Checkbox } from "../src/Checkbox";
import { Field } from "../src/Field";
import { Input } from "../src/Input";
import { Select } from "../src/Select";
import { TextArea } from "../src/TextArea";

const meta = preview.meta({
  title: "Components/Compact",
  parameters: { docs: { source: { type: "dynamic" } } },
});

const form = (
  <>
    <Field label="Nombre">
      <Input defaultValue="Hola, VPromise" />
    </Field>
    <Field label="Categoría">
      <Select defaultValue="">
        <option value="" disabled>
          Seleccionar
        </option>
        <option>VTuber</option>
        <option>Ilustrador</option>
      </Select>
    </Field>
    <Field label="Mensaje" className="sm:col-span-2">
      <TextArea rows={3} placeholder="Escribe tu texto aquí" />
    </Field>
    <Checkbox defaultChecked>Acepto los términos</Checkbox>
    <div className="flex flex-wrap gap-2 sm:justify-end">
      <Button>Cancelar</Button>
      <Button variant="primary">Enviar</Button>
    </div>
  </>
);

/** `vp-compact` on a form, a whole screen or a single control gives it a size for app screens. */
export const Form = meta.story({
  render: () => (
    <div className="vp-compact grid max-w-3xl items-center gap-4 sm:grid-cols-2">{form}</div>
  ),
});

/** The height, the text size and the fields' outline are variables, so an app can go denser. */
export const Denser = meta.story({
  render: () => (
    <div className="vp-compact grid max-w-3xl items-center gap-4 [--vp-compact-height:40px] [--vp-compact-text:14px] [--vp-line-width:1px] sm:grid-cols-2">
      {form}
    </div>
  ),
});
