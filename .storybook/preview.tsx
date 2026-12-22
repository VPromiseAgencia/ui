import "@fontsource/poppins/400.css";
import "@fontsource/poppins/600.css";
import "./preview.css";
import addonA11y from "@storybook/addon-a11y";
import addonDocs from "@storybook/addon-docs";
import { definePreview } from "@storybook/react-vite";
import { theme } from "./theme";

const SURFACES = {
  dark: "bg-azul-marino text-blanco",
  light: "vp-light bg-blanco text-negro",
};

export default definePreview({
  addons: [addonDocs(), addonA11y()],
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    // The surface menu below replaces it: components need vp-light, not only a colour.
    backgrounds: { disable: true },
    docs: { theme },
  },
  globalTypes: {
    surface: {
      description: "Background the components sit on",
      toolbar: {
        icon: "contrast",
        dynamicTitle: true,
        items: [
          { value: "dark", title: "Dark" },
          { value: "light", title: "Light (vp-light)" },
        ],
      },
    },
  },
  initialGlobals: { surface: "dark" },
  decorators: [
    (Story, { args, globals, viewMode }) => (
      <div
        className={`p-8 font-body ${SURFACES[globals.surface as keyof typeof SURFACES]} ${viewMode === "story" ? "min-h-screen" : ""}`}
      >
        {/* React reads these two only on mount, so remount when a control changes them. */}
        <Story key={`${args.defaultValue}-${args.defaultChecked}`} />
      </div>
    ),
  ],
});
