import { solid, gloss } from "./kit.js";
const C = { base: "#FAB005", shade: "#D48A00", light: "#FFF1C2", tick: "#40C057", tickShade: "#2B9A43", ink: "#B8AE9C" };
const P = { base: "#FBF8F2", shade: "#D9D1C3" };
// Shopping list on a notepad: a binding strip on top and three rows with check boxes, ticked off one by one.
const PAD = "M12 8 H36 A3 3 0 0 1 39 11 V41 A3 3 0 0 1 36 44 H12 A3 3 0 0 1 9 41 V11 A3 3 0 0 1 12 8 Z";
const BIND = "M11.5 5 H36.5 A2.5 2.5 0 0 1 39 7.5 V13 H9 V7.5 A2.5 2.5 0 0 1 11.5 5 Z";
const ROWS = [19, 27, 35];
const box = (y) => `M14 ${y - 2.75} H19.5 V${y + 2.75} H14 Z`;
const check = (y) => `M14.8 ${y - 0.4} L16.4 ${y + 1.4} L19.6 ${y - 2.2}`;
export default {
  name: "shopping-list", label: "Shopping list", group: "Shopping", story: "Items get ticked off one by one", color: C.base, accent: C.tick,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(PAD, P, 1.6)}
  ${solid(BIND, C, 1.2)}
  <path class="dt" d="M15 7.8 h2 v2.4 h-2 Z M23 7.8 h2 v2.4 h-2 Z M31 7.8 h2 v2.4 h-2 Z" fill="${C.shade}"/>
  <path d="${ROWS.map(box).join(" ")}" fill="none" stroke="${C.shade}" stroke-width="1.6" stroke-linejoin="round"/>
  <rect x="22" y="17.8" width="12" height="2.4" rx="1.2" fill="${P.shade}"/><rect x="22" y="25.8" width="9" height="2.4" rx="1.2" fill="${P.shade}"/>
  <rect class="dt" x="22" y="33.8" width="11" height="2.4" rx="1.2" fill="${P.shade}"/>
  ${ROWS.map((y, i) => `<g data-part="tick${i + 1}" opacity="0"><path d="${box(y)}" fill="${C.tick}"/><path d="${check(y)}" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></g>`).join("")}
</svg>`,
  glyph: `
  <path class="gap" d="${PAD}"/><path d="${PAD}"/>
  <path class="gap" d="${BIND}"/><path d="${BIND}"/>
  <path class="ko" d="${ROWS.map(box).join(" ")} M22 17.8 h12 v2.4 h-12 Z M22 25.8 h9 v2.4 h-9 Z"/>
  ${ROWS.map((y, i) => `<g data-part="tick${i + 1}" opacity="0"><rect x="15" y="${y - 1.75}" width="3.5" height="3.5" rx=".8"/></g>`).join("")}`,
  line: `
  <path class="s lt" d="${PAD}"/>
  <path class="s" d="${BIND}"/>
  <path d="${ROWS.map(box).join(" ")}"/>
  <path d="M23 19 H33 M23 27 H30"/>
  ${ROWS.map((y, i) => `<g data-part="tick${i + 1}" opacity="0"><path class="s ac" d="${box(y)}"/><path d="${check(y)}"/></g>`).join("")}`,
  parts: { tick1: null, tick2: null, tick3: null },
  motion: [{ verb: "light", sequence: ["tick1", "tick2", "tick3"], fill: true, hold: 500, tone: "none" }],
};
