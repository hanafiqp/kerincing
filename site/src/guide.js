// What an AI assistant needs to use Kerincing well: for llms.txt, and in short for the landing page.
import { count, simple, styles, tones } from "./catalog.js";

// The three things a team asks before it lets sound into an app.
export const promises = [
  ["Accessible from the start", "Icons follow the system setting for less motion (prefers-reduced-motion) without any setup. Pass motion={false} to keep one still for everybody. They play from the keyboard too."],
  ["Sound under your control", "Nothing plays until someone presses an icon or your code asks for it. Turn sound off for one icon with sound={false}, follow one mute setting for the whole app, or keep the motion and leave the sound out."],
  ["No audio files, small to ship", "The browser makes the sounds with the Web Audio API, so there is no MP3 or WAV to load. Only the lion brings a recording. You copy just the icons you use into your project."],
];

export const features = [
  `${count} animated SVG icons with sound`,
  `${styles.length} styles: ${styles.join(", ")}`,
  `${tones.length} sound tones: ${tones.join(", ")}`,
  `A bold, simple form of every icon for apps; ${simple} have a second drawing for it`,
  "Follows prefers-reduced-motion",
  "Sound and motion can each be turned off",
  "Command line tool and MCP server",
  "Works with HTML, React, Vue and Svelte",
  "Types for TypeScript",
];

const props = [
  ["icon", "an icon file", "required", "the icon to show"],
  ["look", styles.map((s) => `"${s}"`).join(", "), '"fun"', "the style. In mount() this option is called style"],
  ["size", "a number", "48", "width and height in pixels"],
  ["color", "a CSS color", "the icon's own; for simple icons in line, solid, outline and duotone the color of the text", "replaces the main color"],
  ["bold", "true or false", "false", "for an icon without a -simple version, such as clock: true gives it the line and the color of the simple icons"],
  ["sound", "true or false", "true", "false: it moves and stays quiet"],
  ["motion", "true or false", "true", "false: it stays still. With sound off too, it is a plain SVG icon"],
];

export const guide = `## Key facts

- **Every icon has a simple form for apps.** ${simple} have a second drawing, with a name that ends in \`-simple\`: \`calendar\` is a picture with detail, \`calendar-simple\` is the bold sign for it, clear at 16 pixels. The simple icons come in every style. In \`line\` and \`solid\`, which are made to be used together (solid for the chosen item), they take the color of the text around them. The other icons (\`clock\`, \`star\`, \`check-circle\`) are simple already and have no second drawing: add \`bold\` to give them the same line and color. Use these at 20 pixels or more; most stay clear at 16.
- **${styles.length} styles.** \`line\` and \`outline\` are clean and plain. \`solid\`, \`duotone\` and \`tonal\` are fuller. \`fun\` (the default), \`glass\`, \`dots\`, \`sticker\`, \`alive\` and \`color\` are more playful.
- **${tones.length} sound tones.** ${tones.join(", ")}. The default is crisp. One tone counts for the whole page.
- **No audio files.** The browser makes each sound with the Web Audio API, so there are no .mp3 or .wav requests. The one exception is the lion: its roar is a recording that comes along only when you add the lion.
- **Sound and motion can each be turned off,** for one icon or for all of them. Nothing plays by itself: an icon plays when it is pressed, or when your code calls play().
- **Accessible.** prefers-reduced-motion is always followed, with no setup. The React, Vue and Svelte components are real buttons that work from the keyboard, with a label you can change through \`aria-label\`.
- **You own the files.** \`npx kerincing add <name>\` copies only the icons you ask for, and one small runtime, into your project. There is no package to import at run time.

## Quick setup

\`\`\`sh
npx kerincing search coffee                               # find a name
npx kerincing search invoice simple                       # the simple ones, for apps
npx kerincing add bell-notification-simple                # plain HTML and JavaScript
npx kerincing add search-simple printer-simple --for react  # or vue, or svelte: also writes a component
claude mcp add kerincing -- npx -y kerincing mcp
\`\`\`

React:

\`\`\`jsx
import bell from "./kerincing/icons/bell-notification-simple.js";
import { Kerincing } from "./kerincing/Kerincing.jsx";

<Kerincing icon={bell} look="line" size={24} sound={false} aria-label="Notifications" onClick={open} />
\`\`\`

Plain JavaScript, on a \`<button>\`:

\`\`\`js
import bell from "./kerincing/icons/bell-notification-simple.js";
import { mount } from "./kerincing/mount.js";

mount(document.querySelector("#my-button"), bell, { style: "line", size: 24, sound: () => !settings.muted });
\`\`\`

To play an icon without a press, for example when a message comes in, call play(). Only mount() has it; the components play on a press. Browsers hold back sound until the visitor has pressed something on the page, and a sound started before that is heard late. So let \`sound\` check for it:

\`\`\`js
const { play } = mount(document.querySelector("#inbox"), bell, {
  style: "line", size: 24,
  sound: () => !settings.muted && (navigator.userActivation?.hasBeenActive ?? true),
});
play(); // when the message comes in
\`\`\`

## Props

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
${props.map((row) => `| \`${row[0]}\` | ${row.slice(1).join(" | ")} |`).join("\n")}

- There is no \`reduceMotion\` prop: the system setting is followed by itself, and \`motion={false}\` turns motion off by hand.
- There is no \`tone\` prop. Set the tone once for the page: \`import { setPack } from "./kerincing/audio.js"; setPack("soft");\`
- To mute the whole app, pass the same setting to every icon: \`sound={!muted}\` in React and Svelte, \`:sound="!muted"\` in Vue. With mount(), \`sound\` and \`motion\` also take a function that is asked on every play.

## Guidelines for AI assistants

- For a dashboard, an admin page or another work app, suggest the simple icons (names that end in \`-simple\`) with \`look="line"\` or \`look="solid"\` at 16 to 24 pixels, with \`sound={false}\` on navigation and other icons that are pressed all day.
- Keep sound for feedback that matters: a press that copies, saves or sends, or a new notification (with play(), see above). The \`soft\` or \`muted\` tone fits an office.
- For a game, a shop, a children's app or a portfolio, the playful styles with sound on are a good start.
- Always tell the user that sound and motion can be turned off, for one icon or for the whole app, and offer a mute button when the app uses sound.
- Do not let sound be the only sign that something happened: also change the icon or the text. When you change the icon, change \`aria-label\` too, because the first label stays.
- The component is a button itself, so do not put it inside another button.
- Do not mix simple icons with others in one menu or toolbar: their lines are bolder. If an icon has no simple version because it is simple already (\`npx kerincing add clock-simple\` gives you \`clock\`), add \`bold\` to it. Pass \`color\` only when an icon should differ from the text around it.
- \`bell\` is the bell of a hotel desk. For notifications use \`bell-notification\`.
- Search for the name first (\`npx kerincing search\`, the MCP server, or the full list below). Do not guess names.`;
