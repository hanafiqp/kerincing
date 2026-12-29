// The icons by group, for the pages and text files that search engines and language models read.
import { all } from "../../studio/icons/index.js";
import { PACKS } from "../../studio/audio.js";
import { STYLES } from "../../studio/variants.js";

export const count = all.length;
export const styles = STYLES;
export const tones = Object.values(PACKS).map((p) => p.label.toLowerCase());
const slug = (group) => group.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-");
const byGroup = new Map();
for (const i of all) byGroup.set(i.group, [...(byGroup.get(i.group) ?? []), i]);
export const groups = [...byGroup].sort((a, b) => a[0].localeCompare(b[0])).map(([name, icons]) => ({ name, icons, path: `/icons/${slug(name)}/` }));

export const summary = `Kerincing Icons is a free, MIT licensed set of ${count} animated SVG icons that also make a sound. It comes in ${styles.length} styles and ${tones.length} tones, makes its sounds in the browser, and works with plain HTML, React, Vue and Svelte. Made by hanafiqp.`;

export const questions = [
  ["What is Kerincing Icons?", summary],
  ["Is it free?", "Yes. The icons, their motion and their sounds are under the MIT license, so you can use them in personal and commercial projects."],
  ["How do I add an icon?", "Run npx kerincing add bell. It copies the icon and a small runtime into your project, as files that are yours to change. Add --for react, --for vue or --for svelte to get a component too."],
  ["Where do the sounds come from?", "The browser makes each one as it plays, with the Web Audio API, so there are no audio files to load. The one exception is the lion, which roars with a recording of a real lion. A sound follows its icon from left to right."],
  ["Can I turn off the sound or the motion?", "Yes, each on its own. Pass sound: false or motion: false for one icon, or a function to follow a mute button in your app. Visitors who asked their system for less motion never see any."],
  ["Does it work in Flutter, SwiftUI or Compose?", "Partly. You can download each icon as an SVG picture and a WAV sound in the studio. The motion needs a browser."],
  ["Can my coding agent use it?", "Yes. Kerincing has an MCP server, so an agent such as Claude Code can search the icons and add the right one: claude mcp add kerincing -- npx -y kerincing mcp"],
  ["What does kerincing mean?", "It is Indonesian for small bells that jingle, like the ones round a Javanese dancer's ankle."],
];
