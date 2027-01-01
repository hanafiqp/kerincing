# Kerincing Icons

5,000+ free SVG icons for apps and websites. Every icon has a simple form for menus, tables and toolbars,
and can move and make a sound when pressed. Every sound is made as it plays,
except the roar of the lion: that is a real one, and it only comes along when you add the lion.
[Try them in the studio](https://kerincing.vercel.app/studio/).

[![Kerincing icons moving one after another](https://raw.githubusercontent.com/hanafiqp/kerincing/pilot/.github/media/icons.webp)](https://kerincing.vercel.app/studio/)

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

Styles: fun, solid, outline, line, duotone, tonal, glass, dots, sticker, alive, color.
`line` is one pen stroke (a check is a single line); `outline` draws round the shape.
Other option: `color` (a CSS color).

## Without sound or motion

Both are on unless you turn them off. With both off, the icon is a still picture.

```js
mount(el, coffeeCup, { sound: false });                 // moves, stays quiet
mount(el, coffeeCup, { motion: false });                // sounds, stays still
mount(el, coffeeCup, { sound: () => !settings.muted }); // asked on every play, for a mute button
```

The components take the same: `<Kerincing icon={bell} sound={false} motion={false} />`.
Visitors who asked their system for less motion never see any.

## In a dashboard or another work app

Use the simple icons: their names end in `-simple`. They are bold, stay clear at 16 px, and take the color of your text. `line` and `solid` are a pair, so the chosen item can be solid. Keep navigation silent, and save the sound for what matters, such as a press that copies or saves.

```jsx
import search from "./kerincing/icons/search-simple.js";

<Kerincing icon={search} look="line" size={24} sound={false} />
```

`npx kerincing search invoice simple` finds the simple ones. Icons without a `-simple` version, such as a clock or a star, are simple already: `add clock-simple` gives you `clock`, and `bold` gives it the same line and color. Use those at 20 px or more; most stay clear at 16.

## React, Vue, Svelte

```sh
npx kerincing add bell --for react   # or vue, or svelte: also writes a small component
```

```jsx
import bell from "./kerincing/icons/bell.js";
import { Kerincing } from "./kerincing/Kerincing.jsx";

<Kerincing icon={bell} look="fun" size={48} />
```

## TypeScript

In a folder with a `tsconfig.json`, `add` writes the types too: a `.d.ts` next to each icon, and a typed component.
In a monorepo, or anywhere else, ask for them with `--ts`.

## Tones

One tone for the whole page: crisp (the default), soft, muted, bright, felt, glass or arcade.

```js
import { setPack } from "./kerincing/audio.js";
setPack("soft");
```

## Updating

`add` never replaces a file that differs from its own, so files from an older version stay as they are.
To move to a new version, add your icons again with `--force`. This also replaces changes you made yourself.

```sh
npx kerincing@latest add bell coffee-cup --force
```

## For coding agents (MCP)

A guide for AI assistants, with the props and when to stay quiet: [llms.txt](https://kerincing.vercel.app/llms.txt).

```sh
claude mcp add kerincing -- npx -y kerincing mcp
```

Other clients:

```json
{ "mcpServers": { "kerincing": { "command": "npx", "args": ["-y", "kerincing", "mcp"] } } }
```

Tools: `search_icons`, `list_groups`, `get_icon`.

## License

MIT
