import { solid, gloss } from "./kit.js";
const C = { base: "#FAB005", shade: "#D48A00", light: "#FFF1C2", tick: "#40C057", tickShade: "#2B9A43", ink: "#B8AE9C" };
const P = { base: "#FBF8F2", shade: "#D9D1C3" };
// Shopping list on a notepad: a binding strip on top and three rows with check boxes, ticked off one by one.
const PAD = "M12 8 H36 A3 3 0 0 1 39 11 V41 A3 3 0 0 1 36 44 H12 A3 3 0 0 1 9 41 V11 A3 3 0 0 1 12 8 Z";
const BIND = "M11.5 5 H36.5 A2.5 2.5 0 0 1 39 7.5 V13 H9 V7.5 A2.5 2.5 0 0 1 11.5 5 Z";
const ROWS = [19.5, 28.5, 37.5];
const box = (y) => `M13.5 ${y - 3} H19.5 V${y + 3} H13.5 Z`;
const check = (y) => `M14.6 ${y - 0.2} L16.3 ${y + 1.6} L18.6 ${y - 1.8}`;
export default {
  name: "shopping-list", label: "Shopping list", group: "Shopping", story: "Items get ticked off one by one", color: C.base, accent: C.tick,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(PAD, P, 1.6)}
  ${solid(BIND, C, 1.2)}
  <path class="dt" d="M15 7.8 h2 v2.4 h-2 Z M23 7.8 h2 v2.4 h-2 Z M31 7.8 h2 v2.4 h-2 Z" fill="${C.shade}"/>
  <path d="${ROWS.map(box).join(" ")}" fill="none" stroke="${C.shade}" stroke-width="1.6" stroke-linejoin="round"/>
  <rect x="22" y="18.3" width="12" height="2.4" rx="1.2" fill="${P.shade}"/><rect x="22" y="27.3" width="9" height="2.4" rx="1.2" fill="${P.shade}"/>
  <rect class="dt" x="22" y="36.3" width="11" height="2.4" rx="1.2" fill="${P.shade}"/>
  ${ROWS.map((y, i) => `<g data-part="tick${i + 1}" opacity="0"><path d="${box(y)}" fill="${C.tick}"/><path d="${check(y)}" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></g>`).join("")}
</svg>`,
  glyph: `
  <path class="gap" d="${PAD}"/><path d="${PAD}"/>
  <path class="gap" d="${BIND}"/><path d="${BIND}"/>
  <path class="ko" d="${ROWS.map(box).join(" ")} M22 18.3 h12 v2.4 h-12 Z M22 27.3 h9 v2.4 h-9 Z"/>
  ${ROWS.map((y, i) => `<g data-part="tick${i + 1}" opacity="0"><rect x="15" y="${y - 1.5}" width="3" height="3" rx=".8"/></g>`).join("")}`,
  line: `
  <path class="s lt" d="${PAD}"/>
  <path class="s" d="${BIND}"/>
  <path d="${ROWS.map(box).join(" ")}"/>
  <path d="M23 19.5 H33 M23 28.5 H30"/>
  ${ROWS.map((y, i) => `<g data-part="tick${i + 1}" opacity="0"><path class="s ac" d="${box(y)}"/></g>`).join("")}`,
  parts: { tick1: null, tick2: null, tick3: null },
  motion: [{ verb: "light", sfx: "rasp", sequence: ["tick1", "tick2", "tick3"], fill: true, hold: 500, tone: "none" }],
  pen: { 0: [38, 7.4] },
};
