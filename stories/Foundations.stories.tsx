import preview from "../.storybook/preview";
import themeCss from "../src/theme.css?raw";

const meta = preview.meta({ title: "Foundations" });

/** Reads the tokens from theme.css, so this page never lists one that is gone. */
function tokens(prefix: string) {
  return [...themeCss.matchAll(new RegExp(`--${prefix}-([a-z0-9-]+): ([^;]+);`, "g"))]
    .map(([, name, value]) => ({ name, value }))
    .filter(({ name }) => !name.includes("--"));
}

export const Colours = meta.story({
  render: () => (
    <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
      {tokens("color").map(({ name, value }) => (
        <div key={name} className="text-cuerpo-4">
          <div
            className="mb-2 h-20 rounded-[9px] ring-1 ring-gris-claro/40 ring-inset"
            style={{ background: `var(--color-${name})` }}
          />
          <p className="font-semibold">{name}</p>
          <p>{value}</p>
        </div>
      ))}
    </div>
  ),
});

/** The signature gradient, from the `vp-gradient` class. */
export const Gradient = meta.story({
  render: () => <div className="vp-gradient h-60 rounded-[30px]" />,
});

/** `encabezado` is Ade, capitals only. `cuerpo` and `boton` are Poppins. */
export const Type = meta.story({
  render: () => (
    <div className="flex flex-col gap-8">
      {tokens("text").map(({ name, value }) => (
        <div key={name}>
          <p className="text-cuerpo-4">
            text-{name} · {value}
          </p>
          <p
            className={
              name.startsWith("encabezado")
                ? "font-display uppercase"
                : name.startsWith("boton")
                  ? "font-ui font-semibold"
                  : "font-body"
            }
            style={{
              fontSize: `var(--text-${name})`,
              lineHeight: `var(--text-${name}--line-height)`,
            }}
          >
            Talento virtual
          </p>
        </div>
      ))}
    </div>
  ),
});
