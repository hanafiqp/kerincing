<div align="center">

# Kerincing Icons

**5,000+ free SVG icons for apps and websites. Simple when you need it, with motion and sound when you want it.**

[Website](https://kerincing.vercel.app) · [Studio](https://kerincing.vercel.app/studio/) · [All icons](https://kerincing.vercel.app/icons/) · [npm](https://www.npmjs.com/package/kerincing) · [Request an icon](https://kerincing.vercel.app/request/)

[![npm version](https://img.shields.io/npm/v/kerincing?color=c8323a&label=npm)](https://www.npmjs.com/package/kerincing) [![MIT license](https://img.shields.io/badge/license-MIT-17181c)](LICENSE)

<a href="https://kerincing.vercel.app/studio/"><img src=".github/media/icons.webp" width="960" alt="32 Kerincing icons moving one after another: a bell rings, an umbrella folds, a butterfly flaps"></a>

</div>

- **Ready for your app.** Every icon has a simple form for menus, tables and toolbars, in `line` and `solid`, that takes the color of your text.
- **Every icon has its own motion and its own sound.** A cup steams, a gong rings, a cat meows.
- **Sounds made on the spot.** The browser makes each one as it plays, with no audio files. Only the lion is a recording of a real one.
- **You own the code.** The icon and its small runtime are copied into your project. Nothing to load from a server.
- **Free.** MIT license, also for commercial work.

*Kerincing* are small bells that jingle, like the ones round a Javanese dancer's ankle.

## Add one

```sh
npx kerincing search coffee
npx kerincing add coffee-cup     # copies the icon and its runtime into ./kerincing
```

```html
<button id="order"></button>
<script type="module">
  import coffeeCup from "./kerincing/icons/coffee-cup.js";
  import { mount } from "./kerincing/mount.js";
  mount(document.querySelector("#order"), coffeeCup, { style: "fun", size: 48 });
</script>
```

**React, Vue or Svelte:** add `--for react`, `--for vue` or `--for svelte`, and you get a small component too.

```jsx
<Kerincing icon={coffeeCup} look="fun" size={48} />
```

**TypeScript:** in a folder with a `tsconfig.json`, `add` writes the types too. Elsewhere, ask for them with `--ts`.

**Flutter, SwiftUI and Compose:** the [studio](https://kerincing.vercel.app/studio/) gives you the picture, the sound and the code. Motion is for the web only, for now.

## In a dashboard or another work app

Use the simple icons: their names end in `-simple`. They are bold, stay clear at 16 px, and take the color of your text. `line` and `solid` are a pair, so the chosen item can be solid. Keep navigation silent, and save the sound for what matters, such as a press that copies or saves.

```jsx
import search from "./kerincing/icons/search-simple.js";

<Kerincing icon={search} look="line" size={24} sound={false} />
```

`npx kerincing search invoice simple` finds the simple ones. Icons without a `-simple` version, such as a clock or a star, are simple already: `add clock-simple` gives you `clock`, and `bold` gives it the same line and color. Use those at 20 px or more; most stay clear at 16.

Nothing plays until someone presses an icon or your code asks for it. Sound and motion can each be turned off, and people who asked their system for less motion never see any.

## Let your coding agent pick

Kerincing is also an MCP server, so an agent can search the icons and add them itself.

```sh
claude mcp add kerincing -- npx -y kerincing mcp
```

For any other assistant, give it [llms.txt](https://kerincing.vercel.app/llms.txt): the commands, the props and when to stay quiet.

## Eleven styles

<img src=".github/media/styles.webp" width="960" alt="The same coffee cup in eleven styles: fun, solid, outline, line, duotone, tonal, glass, dots, sticker, alive and color">

**Line** is drawn with one pen: a check is a single stroke, and a circle is a line whose ends do not meet. **Outline** draws round the shape.

And seven tones: crisp, soft, muted, bright, felt, glass and arcade.

## Without sound or motion

```js
mount(el, coffeeCup, { sound: false });   // moves, stays quiet
mount(el, coffeeCup, { motion: false });  // sounds, stays still
```

Visitors who asked their system for less motion never see any. More options are in the [package guide](npm/README.md).

## Have a look around

| [Landing](https://kerincing.vercel.app) | [Studio](https://kerincing.vercel.app/studio/?icon=ketupat&style=glass) |
|---|---|
| <a href="https://kerincing.vercel.app"><img src=".github/media/landing.webp" alt="The landing page: icons hang from strings above the title Icons that move and jingle"></a> | <a href="https://kerincing.vercel.app/studio/?icon=ketupat&style=glass"><img src=".github/media/studio-glass.webp" alt="The studio: a grid of icons in the glass style, with the sound and the code of the chosen one"></a> |
| **[Most played icons](https://kerincing.vercel.app/ranks/)** | **[Request an icon](https://kerincing.vercel.app/request/)** |
| <a href="https://kerincing.vercel.app/ranks/"><img src=".github/media/ranks.webp" alt="The ranks page: the more an icon is played, the lower it hangs"></a> | <a href="https://kerincing.vercel.app/request/"><img src=".github/media/request.webp" alt="The request form, with an empty card waiting for a new icon"></a> |

## Help out

Miss an icon? [Request it](https://kerincing.vercel.app/request/). Found a bug? [Open an issue](https://github.com/hanafiqp/kerincing/issues). Want to work on it? Start with [CONTRIBUTING.md](CONTRIBUTING.md).

Like it? A star helps others find it, and you can [buy me a coffee](https://buymeacoffee.com/hanafiqp).

## License

[MIT](LICENSE), by [hanafiqp](https://hanafiqp.dev).
