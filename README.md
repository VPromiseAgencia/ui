# @vpromise/ui

The shared VPromise style: colours, type scale, the signature gradient, and the base components, taken from the Figma page "Sistema de Diseño". Needs Tailwind CSS v4 and React 19.

See every colour, text size and component in the [Storybook](https://vpromiseagencia.github.io/ui/).

## Install

Each version is a file on a [GitHub release](https://github.com/VPromiseAgencia/ui/releases). Install it by URL; no token is needed.

```sh
pnpm add https://github.com/VPromiseAgencia/ui/releases/download/v0.3.0/vpromise-ui-0.3.0.tgz
npm install https://github.com/VPromiseAgencia/ui/releases/download/v0.3.0/vpromise-ui-0.3.0.tgz
```

To update an app, run the same command with the new version.

Apps that use pnpm need `"packageManager": "pnpm@10.34.10"` or newer in `package.json`. Older versions such as 10.11.1 leave the file's checksum out of the lockfile, and newer ones then refuse to install it.

## Use

Import the CSS after Tailwind, in the app's global stylesheet:

```css
@import "tailwindcss";
@import "@vpromise/ui/styles.css";
```

`styles.css` adds Tailwind tokens (`bg-azul-marino`, `text-cuerpo-2`, `font-display`, `tablet:`…) and the `vp-*` classes. It does not restyle anything until you use them. `@vpromise/ui/theme.css` has the tokens alone.

Load Poppins (400 and 600) with `next/font` and set its `variable` to `--font-poppins` on `<html>`. Ade, the display font, loads by itself.

```tsx
import { Button, Field, Input } from "@vpromise/ui";

<Field label="Nombre" error={errors.name}>
  <Input name="name" placeholder="Escribe tu nombre" />
</Field>
<Button>Enviar</Button>
<Link href="/talentos" className="vp-btn vp-btn--sm vp-btn--outline">Ver más</Link>
```

- **Components:** `Button`, `IconButton`, `Input`, `TextArea`, `Select`, `Checkbox`, `Radio`, `Field`, `Notice`, `Dialog`, `Logo`, `Star`, `StarRule`, `SocialIcon`, `SkipLink`, `Loader`.
- **App screens:** Figma draws the controls for marketing pages. Add `vp-compact` to a form, a whole screen or one control to make them 44px tall with 16px text. To go denser, set `--vp-compact-height` and `--vp-compact-text`, but only under `@media (pointer: fine)`: fingers need 44px, and iOS zooms into fields with smaller text. `--vp-line-width` thins the outline of the fields at rest.
- **Menus:** `vp-nav-link` on a link or button draws the brand's line under it on hover, with `aria-current="page"` and with `aria-expanded="true"`.
- **Light sections:** components expect a dark background. Add `vp-light` to a white section to switch the ones inside it.
- **Logo:** `<Logo />` is for dark backgrounds. On white use `<Logo variant="mono" />` inside `vp-light`, which turns it black. Size it with a height class: `className="h-32"`.
- **Social icons:** `<SocialIcon name="twitch" />` is for dark backgrounds too. On white use `variant="mono"`, which takes the colour of the text.
- **Loader:** `<Loader className="fixed inset-0" />` covers the screen and loops. Pass `progress={40}` to show real progress. It needs no JavaScript, so it works in a Next.js `loading.tsx`.
- **Ade is capitals only:** set `uppercase` on `font-display` text.
- **`tailwind-merge`:** it reads `text-cuerpo-2` as a colour and drops it next to one such as `text-blanco`. Register the sizes with `extendTailwindMerge` in apps that merge classes.

## Change it

1. Edit `src/`, with `pnpm storybook` open at http://localhost:6006 to see the result. A new component needs a story in `stories/`. To try the package in an app before releasing, run `pnpm pack` and install the resulting `.tgz` there by path.
2. Raise `version` in `package.json` and merge to `main`. That also updates the public Storybook.
3. Tag that commit and push the tag: `git tag v0.2.0 && git push origin v0.2.0`. The release builds itself.
4. Update each app to the new URL.

Never replace the file on an existing release: apps record its checksum, so their installs would fail.
