import { solid, gloss } from "./kit.js";
const C = { base: "#F07A2B", shade: "#C25814", light: "#FCD9BF", ink: "#D63B55" };
const P = { base: "#FBF8F2", shade: "#D9D1C3" };
const KNOB = "M18.5 9.5 A5.5 5.5 0 0 1 29.5 9.5 A5.5 5.5 0 0 1 18.5 9.5 Z";
const GRIP = "M16 20 H32 A2 2 0 0 1 33.9 21.4 L35.5 27 H12.5 L14.1 21.4 A2 2 0 0 1 16 20 Z";
const SHEET = "M14 35 H40.5 A1.6 1.6 0 0 1 42 37.2 L39.6 41.8 A2.2 2.2 0 0 1 37.6 43 H10.5 A1.6 1.6 0 0 1 9 40.8 L11.6 36.2 A2.2 2.2 0 0 1 14 35 Z";
export default {
  name: "stamp", label: "Rubber stamp", group: "Front desk", story: "Stamp thumps down, ink mark appears", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(SHEET, P, 1.6)}
  <path data-part="mark" d="M16.5 37 H35.5 L34 40.8 H15 Z" fill="${C.ink}" opacity="0"/>
  <g data-part="stamp">
    <rect x="21" y="13" width="6" height="8" fill="${C.shade}"/>
    ${solid(KNOB, C, 1.4)}${solid(GRIP, C, 1.4)}
    <rect x="11" y="27" width="26" height="5" rx="1.5" fill="${C.shade}"/>
    <rect class="dt" x="13" y="30" width="22" height="2" rx="1" fill="${C.ink}"/>
    ${gloss(20.5, 6.5, 4)}${gloss(16.5, 22, 8)}</g>
</svg>`,
  glyph: `
  <path d="${SHEET}"/>
  <path data-part="mark" class="lit" d="M16.5 37 H35.5 L34 40.8 H15 Z" opacity="0"/>
  <g data-part="stamp">
    <rect x="21" y="13" width="6" height="8"/><path d="${KNOB}"/>
    <path class="gap" d="${GRIP}"/><path d="${GRIP}"/>
    <rect class="gap" x="11" y="27" width="26" height="5" rx="2.5"/><rect x="11" y="27" width="26" height="5" rx="2.5"/></g>`,
  line: `
  <path class="s lt" d="${SHEET}"/>
  <path data-part="mark" class="lit" d="M16.5 37 H35.5 L34 40.8 H15 Z" opacity="0"/>
  <g data-part="stamp">
    <rect class="s" x="21" y="13" width="6" height="8" rx="1.5"/><path class="s" d="${KNOB}"/>
    <path class="s" d="${GRIP}"/><rect class="s" x="11" y="27" width="26" height="5" rx="2.5"/></g>`,
  parts: { mark: null, stamp: null },
  motion: [{ verb: "press", part: "stamp", depth: 5.5, glow: "mark", material: "stapler" }],
  pen: { 0: [39.2, 6.2] },
};
