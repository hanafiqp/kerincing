import { solid } from "./kit.js";
const C = { base: "#FF7A45", shade: "#D9541F" };
// The looped square, as one band 5 wide with five windows.
const LOOP = "M12.5 4.5 A8 8 0 0 1 20.5 12.5 V15.5 H27.5 V12.5 A8 8 0 1 1 35.5 20.5 H32.5 V27.5 H35.5 A8 8 0 1 1 27.5 35.5 V32.5 H20.5 V35.5 A8 8 0 1 1 12.5 27.5 H15.5 V20.5 H12.5 A8 8 0 0 1 12.5 4.5 Z M20.5 20.5 V27.5 H27.5 V20.5 Z M12.5 9.5 A3 3 0 1 0 12.5 15.5 H15.5 V12.5 A3 3 0 0 0 12.5 9.5 Z M35.5 9.5 A3 3 0 0 0 32.5 12.5 V15.5 H35.5 A3 3 0 1 0 35.5 9.5 Z M12.5 32.5 A3 3 0 1 0 15.5 35.5 V32.5 Z M32.5 32.5 V35.5 A3 3 0 1 0 35.5 32.5 Z";
export default {
  name: "command-key", label: "Command key", group: "Code & git", story: "The key goes down and clicks back", color: C.base,
  body: "plastic", size: 0.4,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="key"><path class="sh" d="${LOOP}" fill="${C.shade}" fill-rule="evenodd" transform="translate(0 1.6)"/><path d="${LOOP}" fill="${C.base}" fill-rule="evenodd"/></g>
</svg>`,
  glyph: `
  <g data-part="key"><path d="${LOOP}" fill-rule="evenodd"/></g>`,
  line: `
  <g data-part="key"><path class="s" d="${LOOP}" fill-rule="evenodd"/></g>`,
  parts: { key: null },
  motion: [
    { verb: "press", part: "key", depth: 4, hold: 120, sfx: "key" },
  ],
  pen: { 0: "M18 18 V12.5 A5.5 5.5 0 1 0 12.5 18 H35.5 A5.5 5.5 0 1 0 30 12.5 V35.5 A5.5 5.5 0 1 0 35.5 30 H12.5 A5.5 5.5 0 1 0 18 35.5 V18" },
};
