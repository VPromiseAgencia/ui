import preview from "../.storybook/preview";
import { SkipLink } from "../src/SkipLink";

const meta = preview.meta({
  title: "Components/SkipLink",
  component: SkipLink,
  argTypes: { children: { control: "text" } },
  // In a frame of its own, or it would show in the corner of the docs page.
  parameters: { docs: { story: { inline: false, height: "160px" } } },
});

/** Click on the text and press Shift+Tab to see it. */
export const Default = meta.story({
  render: (args) => (
    <>
      <SkipLink {...args} />
      <main id="contenido" tabIndex={-1} className="pt-16">
        El contenido de la página.
      </main>
    </>
  ),
});
