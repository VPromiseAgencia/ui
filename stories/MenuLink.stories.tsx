import preview from "../.storybook/preview";

const meta = preview.meta({
  title: "Components/Menu link",
  parameters: { docs: { source: { type: "dynamic" } } },
});

/** `vp-nav-link` draws the line on hover, and keeps it under the current page and whatever is open. */
export const Default = meta.story({
  render: () => (
    <nav aria-label="Principal" className="flex gap-8">
      <a href="#inicio" aria-current="page" className="vp-nav-link">
        Inicio
      </a>
      <a href="#talentos" className="vp-nav-link">
        Talentos
      </a>
      <button type="button" aria-expanded="true" className="vp-nav-link">
        Contacto
      </button>
    </nav>
  ),
});

/** Move the line, or make it thicker, with `after:` utilities. */
export const Adjusted = meta.story({
  render: () => (
    <nav aria-label="Principal">
      <a
        href="#inicio"
        aria-current="page"
        className="vp-nav-link px-3 text-2xl after:inset-x-3 after:bottom-1 after:h-1"
      >
        Inicio
      </a>
    </nav>
  ),
});
