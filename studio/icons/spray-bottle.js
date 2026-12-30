import { solid, gloss } from "./kit.js";
const C = { base: "#40C057", shade: "#2B9442", light: "#D6F5DC", head: "#FF7A59", headShade: "#D9573A", mist: "#8FD3FF" };
const BOTTLE = "M17 25 A4 4 0 0 1 21 21 H31 A4 4 0 0 1 35 25 V40 A3 3 0 0 1 32 43 H20 A3 3 0 0 1 17 40 Z";
// Sprayer head with the nozzle pointing left; the trigger hangs under the nozzle.
const HEAD = "M14 9 H19 V8.5 A1.5 1.5 0 0 1 20.5 7 H32.5 A3.5 3.5 0 0 1 36 10.5 V12.5 A3.5 3.5 0 0 1 32.5 16 H20.5 A1.5 1.5 0 0 1 19 14.5 V13.5 H14 A2.25 2.25 0 0 1 14 9 Z";
const TRIGGER = "M15 16 H19.5 L18 24.4 A2 2 0 0 1 14 23.9 Z";
// Mist: three short rays fanning out from the nozzle.
const RAYS = [[10, 9.3, 6.2, 6.8], [9.6, 11.25, 5.2, 11.25], [10, 13.2, 6.2, 15.7]];
const bar = (x1, y1, x2, y2, w = 2.2) => { const L = Math.hypot(x2 - x1, y2 - y1), r = w / 2, nx = (-(y2 - y1) / L) * r, ny = ((x2 - x1) / L) * r, f = (v) => +v.toFixed(2);
  return `<path d="M${f(x1 + nx)} ${f(y1 + ny)} L${f(x2 + nx)} ${f(y2 + ny)} A${r} ${r} 0 0 0 ${f(x2 - nx)} ${f(y2 - ny)} L${f(x1 - nx)} ${f(y1 - ny)} A${r} ${r} 0 0 0 ${f(x1 + nx)} ${f(y1 + ny)} Z"/>`; };
const rayPath = RAYS.map(([a, b, c, d]) => `M${a} ${b} L${c} ${d}`).join(" ");
export default {
  name: "spray-bottle", label: "Spray bottle", group: "Housekeeping", story: "Trigger squeezes, mist sprays out", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path data-part="mist" d="${rayPath}" fill="none" stroke="${C.mist}" stroke-width="2.2" stroke-linecap="round" opacity="0"/>
  <rect x="21" y="15.5" width="10" height="6" rx="1" fill="${C.headShade}"/>
  ${solid(BOTTLE, C, 1.5)}
  <rect x="20.5" y="27" width="11" height="10" rx="2" fill="${C.light}"/>
  <rect class="dt" x="22.5" y="30" width="7" height="1.6" rx=".8" fill="${C.base}"/>
  <rect class="dt" x="22.5" y="33" width="5" height="1.6" rx=".8" fill="${C.base}"/>
  ${gloss(32, 26, 1.6).replace('height="1.6"', 'height="10"')}
  <g data-part="trigger"><path d="${TRIGGER}" fill="${C.headShade}"/></g>
  ${solid(HEAD, { base: C.head, shade: C.headShade }, 1.2)}
  ${gloss(22, 9, 9)}
</svg>`,
  glyph: `
  <g data-part="mist" opacity="0">${RAYS.map(([a, b, c, d]) => bar(a, b, c, d, 2.2)).join("")}</g>
  <rect x="21" y="15.5" width="10" height="6" rx="1"/>
  <path class="gap" d="${BOTTLE}"/><path d="${BOTTLE}"/><rect class="ko" x="20.5" y="27" width="11" height="10" rx="2"/>
  <g data-part="trigger"><path class="gap" d="${TRIGGER}"/><path d="${TRIGGER}"/></g>
  <path class="gap" d="${HEAD}"/><path d="${HEAD}"/>`,
  line: `
  <g data-part="mist" opacity="0"><path d="${rayPath}"/></g>
  <rect class="s" x="21" y="15.5" width="10" height="6" rx="1"/>
  <path class="s" d="${BOTTLE}"/><rect class="s lt" x="20.5" y="27.5" width="11" height="9.5" rx="2"/>
  <g data-part="trigger"><path class="s" d="${TRIGGER}"/></g>
  <path class="s" d="${HEAD}"/>`,
  parts: { mist: null, trigger: null },
  motion: [{ verb: "press", part: "trigger", hinge: [17.2, 16], angle: -16, glow: "mist", hold: 160 }],
  pen: { 2: [24.2, 6.2], 4: "M17.1 16.95 L15.89 24.86", 5: [11.6, 6.2] },
};
