import { solid, gloss } from "./kit.js";
const C = { base: "#B57BEE", shade: "#8B55C9", light: "#EEDDFF", grip: "#4A3A6B", knob: "#6E5A9C", steam: "#E2D6F2" };
// Pressure cooker: pot, locked lid with a long handle, and the whistle weight on its stem.
// The weight jiggles and whistles while steam hisses out above it.
const BODY = "M5 23 H32 V37 A5 5 0 0 1 27 42 H10 A5 5 0 0 1 5 37 Z";
const LID = "M4 23 C4 19.5 9 18 16.5 18 V14 H20.5 V18 C28 18 33 19.5 33 23 Z";
const HANDLE = "M31 18.5 H42 A2.5 2.5 0 0 1 42 23.5 H31 Z";
const WEIGHT = "M14.5 15 C14.5 11.5 16.3 10 18.5 10 C20.7 10 22.5 11.5 22.5 15 Z";
const wispL = (x, y, h = 7.5, a = 2) => `M${x} ${y} C${x - a} ${y - h / 3} ${x + a} ${y - h * 0.53} ${x} ${y - h}`;
const wispG = (x, y, h = 7.5, a = 2, w = 1.2) =>
  `M${x - w} ${y} C${x - a - w} ${y - h / 3} ${x + a - w} ${y - h * 0.53} ${x - w} ${y - h} A${w} ${w} 0 0 1 ${x + w} ${y - h} ` +
  `C${x + a + w} ${y - h * 0.53} ${x - a + w} ${y - h / 3} ${x + w} ${y} A${w} ${w} 0 0 1 ${x - w} ${y} Z`;
export default {
  name: "pressure-cooker", label: "Pressure cooker", group: "Kitchen", story: "Weight jiggles and whistles, steam hisses", color: C.base, accent: C.knob,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="steam" opacity="0" fill="none" stroke="${C.steam}" stroke-width="2.4" stroke-linecap="round">
    <path d="${wispL(14.5, 9.5, 6, 1.6)}"/><path d="${wispL(23, 9, 6, 1.6)}"/></g>
  ${solid(HANDLE, { base: C.grip, shade: C.grip }, 1)}
  ${solid(BODY, C, 1.6)}
  <rect class="dt" x="5" y="28" width="27" height="1.6" fill="${C.shade}" opacity=".6"/>
  ${gloss(9, 31, 6)}
  ${solid(LID, C, 1.2)}
  <g data-part="weight">${solid(WEIGHT, { base: C.grip, shade: C.grip }, 0.8)}</g>
</svg>`,
  glyph: `
  <g data-part="steam" opacity="0"><path d="${wispG(14.5, 9.5, 6, 1.6)}"/><path d="${wispG(23, 9, 6, 1.6)}"/></g>
  <path d="${HANDLE}"/>
  <path class="gap" d="${BODY}"/><path d="${BODY}"/>
  <path class="gap" d="${LID}"/><path d="${LID}"/>
  <g data-part="weight"><path class="gap" d="${WEIGHT}"/><path d="${WEIGHT}"/></g>`,
  line: `
  <g data-part="steam" opacity="0"><path d="${wispL(14.5, 9.5, 6, 1.6)}"/><path d="${wispL(23, 9, 6, 1.6)}"/></g>
  <path class="s ac" d="${HANDLE}"/>
  <path class="s" d="${BODY}"/>
  <path class="s" d="${LID}"/>
  <g data-part="weight"><path class="s ac" d="${WEIGHT}"/></g>`,
  parts: { steam: null, weight: null },
  motion: [
    { verb: "ring", part: "weight", pivot: [18.5, 15], style: "rattle", amp: 14, sfx: "whistle" },
    { verb: "light", glow: "steam", hold: 650, tone: "none", delay: 150 },
  ],
  pen: { 2: "M32.3 21 L43.2 21", 3: [32.6, 6.4], 4: "M5.79 21.2 L28.43 19.56 M8.57 19.56 L31.21 21.2 M18.5 20.28 L18.5 14.86" },
};
