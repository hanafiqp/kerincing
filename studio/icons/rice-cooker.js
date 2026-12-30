import { solid, gloss } from "./kit.js";
const C = { base: "#57C1F2", shade: "#2E97CA", light: "#DDF3FF", steam: "#CFE6F3" };
// Rice cooker: round pot body with a big "cook" button, domed lid with a knob and a steam vent on the left.
// The button clicks in and steam puffs up from the vent.
const BODY = "M7 24 H41 V36 A8 8 0 0 1 33 44 H15 A8 8 0 0 1 7 36 Z";
const LID = "M6 24 C6 17 12 13.2 20 13 V11.5 A2 2 0 0 1 22 9.5 H26 A2 2 0 0 1 28 11.5 V13 C36 13.2 42 17 42 24 Z";
const BUTTON = "M19 29 H29 A2 2 0 0 1 31 31 V35 A2 2 0 0 1 29 37 H19 A2 2 0 0 1 17 35 V31 A2 2 0 0 1 19 29 Z";
const wispL = (x, y, h = 7.5, a = 2) => `M${x} ${y} C${x - a} ${y - h / 3} ${x + a} ${y - h * 0.53} ${x} ${y - h}`;
const wispG = (x, y, h = 7.5, a = 2, w = 1.2) =>
  `M${x - w} ${y} C${x - a - w} ${y - h / 3} ${x + a - w} ${y - h * 0.53} ${x - w} ${y - h} A${w} ${w} 0 0 1 ${x + w} ${y - h} ` +
  `C${x + a + w} ${y - h * 0.53} ${x - a + w} ${y - h / 3} ${x + w} ${y} A${w} ${w} 0 0 1 ${x - w} ${y} Z`;
export default {
  name: "rice-cooker", label: "Rice cooker", group: "Kitchen", story: "Button clicks, steam puffs from the vent", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="steam" opacity="0" fill="none" stroke="${C.steam}" stroke-width="2.4" stroke-linecap="round">
    <path d="${wispL(10.5, 13, 8, 1.6)}"/><path d="${wispL(16, 11.5, 8, 1.6)}"/></g>
  ${solid(BODY, C, 1.6)}
  <rect class="dt" x="10" y="39.5" width="28" height="1.6" rx=".8" fill="${C.shade}" opacity=".5"/>
  <g data-part="button"><path d="${BUTTON}" fill="${C.light}"/><circle class="dt" cx="24" cy="33" r="1.6" fill="${C.shade}"/></g>
  ${solid(LID, C, 1.2)}${gloss(28, 17, 6)}
  <ellipse class="dt" cx="13" cy="16.6" rx="2" ry="1" fill="${C.shade}"/>
</svg>`,
  glyph: `
  <g data-part="steam" opacity="0"><path d="${wispG(10.5, 13, 8, 1.6)}"/><path d="${wispG(16, 11.5, 8, 1.6)}"/></g>
  <path d="${BODY}"/>
  <g data-part="button"><path class="ko" d="${BUTTON}"/><circle class="dt" cx="24" cy="33" r="1.6"/></g>
  <path class="gap" d="${LID}"/><path d="${LID}"/>`,
  line: `
  <g data-part="steam" opacity="0"><path d="${wispL(10.5, 13, 8, 1.6)}"/><path d="${wispL(16, 11.5, 8, 1.6)}"/></g>
  <path class="s" d="${BODY}"/>
  <g data-part="button"><path class="s lt" d="${BUTTON}"/></g>
  <path class="s" d="${LID}"/>`,
  parts: { steam: null, button: null },
  motion: [
    { verb: "press", part: "button", depth: 1.2 },
    { verb: "light", sfx: "steam", glow: "steam", hold: 700, delay: 160 },
  ],
  pen: { 2: [41, 7.1], 4: [35.6, 6.5] },
};
