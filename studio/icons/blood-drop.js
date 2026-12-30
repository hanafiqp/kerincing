import { solid } from "./kit.js";
const C = { base: "#EF4444", shade: "#C42B2B", light: "#FFE1E1", plus: "#FFF6F6" };
// One plump drop with a plus on it (a donation drop). It wobbles on its base: plip, plop.
const DROP = "M24 5 C29 12 37 20 37 29 A13 13 0 0 1 11 29 C11 20 19 12 24 5 Z";
const PLUS = "M22 24.5 H26 V28 H29.5 V32 H26 V35.5 H22 V32 H18.5 V28 H22 Z";
const SHINE = "M15 30 A9 9 0 0 1 17.5 21.5";
export default {
  name: "blood-drop", label: "Blood drop", group: "Health", story: "Drop wobbles: plip, plop", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="drop">${solid(DROP, C, 1.6)}
    <path d="${PLUS}" fill="${C.plus}"/>
    <path class="hl" d="${SHINE}" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="2.2" stroke-linecap="round"/></g>
</svg>`,
  glyph: `
  <g data-part="drop"><path d="${DROP}"/><path class="ko" d="${PLUS}"/></g>`,
  line: `
  <g data-part="drop"><path class="s" d="${DROP}"/><path class="s lt" d="${PLUS}"/></g>`,
  parts: { drop: null },
  motion: [{ verb: "pop", sfx: "water", part: "drop", scale: 1.12, beats: 2, gap: 60, origin: "50% 100%", tone: "none" }],
  pen: { 0: [9.8, 6.8], 1: "M24 25.38 L24 34.63 M19.38 30 L28.63 30" },
};
