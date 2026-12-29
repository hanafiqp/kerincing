# Kerincing

Icons that move and make a sound when pressed. No audio files: every sound is made as it plays.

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

Styles: fun, solid, outline, duotone, tonal, glass, dots, sticker, alive, color.
Other options: `color` (a CSS color) and `sound` (`true` or `false`). Motion follows `prefers-reduced-motion`.

## React, Vue, Svelte

```sh
npx kerincing add bell --for react   # or vue, or svelte: also writes a small component
```

```jsx
import bell from "./kerincing/icons/bell.js";
import { Kerincing } from "./kerincing/Kerincing.jsx";

<Kerincing icon={bell} look="fun" size={48} />
```

## For coding agents (MCP)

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
