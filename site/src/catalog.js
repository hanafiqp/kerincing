// The icons by group, for the pages and text files that search engines and language models read.
import { all } from "../../studio/icons/index.js";
import { PACKS } from "../../studio/audio.js";
import { STYLES } from "../../studio/variants.js";

export const count = all.filter((i) => !i.simple).length; // different icons; a simple version is not counted as another one
export const simple = all.length - count; // icons with a second, simple drawing (names that end in -simple). The others are simple already.
export const styles = STYLES;
export const tones = Object.values(PACKS).map((p) => p.label.toLowerCase());
const slug = (group) => group.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-");
const byGroup = new Map();
for (const i of all) byGroup.set(i.group, [...(byGroup.get(i.group) ?? []), i]);
export const groups = [...byGroup].sort((a, b) => a[0].localeCompare(b[0])).map(([name, icons]) => ({ name, icons, count: icons.filter((i) => !i.simple).length, path: `/icons/${slug(name)}/` }));

export const summary = `Kerincing Icons is a free, open-source icon set for apps and websites. It has ${count} SVG icons, each with a simple form for menus, tables and toolbars that takes the color of your text. Playful styles, motion and sound are there when you want them, and each can be turned off. It comes in ${styles.length} styles, works with HTML, React, Vue and Svelte, and includes TypeScript types. MIT licensed. Made by hanafiqp.`;

export const questions = [
  ["What is Kerincing Icons?", summary],
  ["Can I use Kerincing Icons in a production app?", "Yes. Use the simple icons in the line or solid style, with sound={false}. They take the color of your text and stay clear at small sizes. The files are copied into your project, so your app does not depend on our server, and there are types for TypeScript. If you only need a still icon, download the SVG of a simple icon from the studio."],
  ["Is it free?", "Yes. The icons, their motion and their sounds are under the MIT license, so you can use them in personal and commercial projects."],
  ["How do I add an icon?", "Run npx kerincing add bell. It copies the icon and a small runtime into your project, as files that are yours to change. Add --for react, --for vue or --for svelte to get a component too. In a TypeScript project it adds the types by itself."],
  ["Where do the sounds come from?", "The browser makes each one as it plays, with the Web Audio API, so there are no audio files to load. The one exception is the lion, which roars with a recording of a real lion. A sound goes left or right with its icon."],
  ["Can I turn off the sound or the motion?", "Yes, each on its own. Pass sound: false or motion: false for one icon, or a function to follow a mute button in your app. Visitors who asked their system for less motion never see any."],
  ["Does it suit a dashboard or another work app?", `Yes. Every icon has a bold, simple form for menus, tables and toolbars. ${simple} icons have a second drawing for it, with a name that ends in -simple. The others, such as a clock or a star, are simple already, and the option bold gives them the same line. Both have a line and a solid version that take the color of the text around them. Use them at 20 pixels or more; most stay clear at 16. Leave navigation icons silent with sound: false, and keep sound for the moments that matter, such as a press that copies or saves. The soft and muted tones are the calmest.`],
  ["Will the sounds annoy people?", "Nothing plays by itself. An icon makes a sound when someone presses it or when your code plays it, and pressing it again stops the old sound first. You can switch the sound off for one icon, or follow one mute setting in your app."],
  ["Is it accessible?", "Icons play from the mouse, touch and the keyboard. The React, Vue and Svelte components are real buttons with a label you can change. The system setting for less motion (prefers-reduced-motion) is followed without any setup. For people who cannot hear the sound, also show the change on the screen, for example with a check or a short text."],
  ["How big is it?", "One icon with its runtime is about 34 KB of JavaScript, minified and compressed. Each icon after that adds about 1 KB, except the lion, whose recording adds about 22 KB. Only the icons you add are in your project, and there are no requests for audio files."],
  ["Does it work in Flutter, SwiftUI or Compose?", "Partly. You can download each icon as an SVG picture and a WAV sound in the studio. The motion needs a browser."],
  ["Can my coding agent use it?", "Yes. Kerincing has an MCP server, so an agent such as Claude Code can search the icons and add the right one: claude mcp add kerincing -- npx -y kerincing mcp"],
  ["What does kerincing mean?", "It is Indonesian for small bells that jingle, like the ones round a Javanese dancer's ankle."],
];
