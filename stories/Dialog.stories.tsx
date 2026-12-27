import { useState } from "react";
import preview from "../.storybook/preview";
import { Button } from "../src/Button";
import { Dialog } from "../src/Dialog";
import { Field } from "../src/Field";
import { Input } from "../src/Input";

const meta = preview.meta({
  title: "Components/Dialog",
  component: Dialog,
  args: { open: false, onClose: () => {}, title: "Nuevo punto de retiro" },
  argTypes: { open: { control: false }, title: { control: "text" }, children: { control: false } },
});

/** With a mouse, it opens ready to type in the first field. */
export const Form = meta.story({
  render: (args) => {
    const [open, setOpen] = useState(false);
    const close = () => setOpen(false);
    return (
      <div className="vp-compact">
        <Button onClick={() => setOpen(true)}>Agregar punto</Button>
        <Dialog {...args} open={open} onClose={close}>
          <form
            className="grid gap-4"
            onSubmit={(event) => {
              event.preventDefault();
              close();
            }}
          >
            <Field label="Nombre">
              <Input required />
            </Field>
            <Field label="Dirección" help="Calle y número, sin la ciudad.">
              <Input required />
            </Field>
            <div className="flex justify-end gap-2">
              <Button type="button" onClick={close}>
                Cancelar
              </Button>
              <Button variant="primary">Guardar</Button>
            </div>
          </form>
        </Dialog>
      </div>
    );
  },
});

/** `closeOnOutsideClick` suits one with nothing to lose, and `data-autofocus` leaves its button
    ready for Enter. Set `--vp-dialog-width` to change its width. */
export const Small = meta.story({
  args: {
    title: "¿Cerrar sesión?",
    closeOnOutsideClick: true,
    className: "[--vp-dialog-width:416px]",
  },
  render: (args) => {
    const [open, setOpen] = useState(false);
    const close = () => setOpen(false);
    return (
      <div className="vp-compact">
        <Button onClick={() => setOpen(true)}>Cerrar sesión</Button>
        <Dialog {...args} open={open} onClose={close}>
          <p>Tendrás que volver a entrar en este dispositivo.</p>
          <div className="mt-6 flex justify-end">
            <Button variant="primary" data-autofocus onClick={close}>
              Salir
            </Button>
          </div>
        </Dialog>
      </div>
    );
  },
});
