import { solid, gloss } from "./kit.js";
const C = { base: "#84CC16", shade: "#5E9A0A", light: "#EDF9D6", can: "#FFB020", canShade: "#D98C00", puff: "#F3FAFF" };
// An L-shaped puffer: a canister standing in the actuator, a mouthpiece to the left.
// The canister is pressed down and a soft puff comes out of the mouthpiece.
const CAN = "M29 4 H35 A2.5 2.5 0 0 1 37.5 6.5 V24 H26.5 V6.5 A2.5 2.5 0 0 1 29 4 Z";
const BODY = "M24 18 H40 V38 A4 4 0 0 1 36 42 H16 A3 3 0 0 1 13 39 V34 A3 3 0 0 1 16 31 H24 Z";
const PUFF = "M7 41 A3.5 3.5 0 0 1 4.5 34.6 A4 4 0 0 1 11 30.8 A3.5 3.5 0 0 1 12.5 41 Z";
export default {
  name: "inhaler", label: "Inhaler", group: "Health", story: "Canister pressed, a soft puff out", color: C.base, accent: C.can,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="can">${solid(CAN, { base: C.can, shade: C.canShade }, 1)}<rect class="dt" x="28.5" y="9" width="7" height="1.6" rx=".8" fill="${C.canShade}"/></g>
  ${solid(BODY, C, 1.6)}
  <rect class="dt" x="13" y="34" width="1.8" height="5" rx=".9" fill="${C.shade}"/>
  ${gloss(26, 20.5, 8)}
  <path data-part="puff" d="${PUFF}" fill="${C.puff}" opacity="0"/>
</svg>`,
  glyph: `
  <g data-part="can"><path d="${CAN}"/></g>
  <path class="gap" d="${BODY}"/><path d="${BODY}"/>
  <path data-part="puff" d="${PUFF}" opacity="0"/>`,
  line: `
  <g data-part="can"><path class="s ac" d="${CAN}"/></g>
  <path class="s" d="${BODY}"/>
  <path data-part="puff" class="s lt" d="${PUFF}" opacity="0"/>`,
  parts: { can: null, puff: null },
  motion: [
    { verb: "press", part: "can", depth: 3.5, hold: 200 },
    { verb: "light", sfx: "steam", glow: "puff", hold: 300, tone: "none", delay: 70 },
  ],
  pen: { 1: [23.6, 6.9] },
};
