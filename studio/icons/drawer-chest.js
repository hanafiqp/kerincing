import { solid, gloss } from "./kit.js";
const C = { base: "#B77BEA", shade: "#8B52C2", light: "#F3E3FF", front: "#C893F2", sock: "#FFC93D", sockShade: "#DB9A12" };
// A tall chest with three wide drawers. The top drawer rolls out toward the viewer and a yellow sock pokes up out of it.
const TOP = "M6.5 4 H41.5 A2 2 0 0 1 43.5 6 V7.5 A2 2 0 0 1 41.5 9.5 H6.5 A2 2 0 0 1 4.5 7.5 V6 A2 2 0 0 1 6.5 4 Z";
const BODY = "M7 8 H41 V42.5 A1.5 1.5 0 0 1 39.5 44 H36.5 A1.5 1.5 0 0 1 35 42.5 V41 H13 V42.5 A1.5 1.5 0 0 1 11.5 44 H8.5 A1.5 1.5 0 0 1 7 42.5 Z";
const HOLE = "M10 9.5 H38 V19 H10 Z";
const SOCK = "M18 19 V14 A3 3 0 0 1 21 11 H28.5 A3 3 0 0 1 28.5 17 H26 V19 Z";
const front = (y) => `M9 ${y} H39 A2 2 0 0 1 41 ${y + 2} V${y + 8.5} A2 2 0 0 1 39 ${y + 10.5} H9 A2 2 0 0 1 7 ${y + 8.5} V${y + 2} A2 2 0 0 1 9 ${y} Z`;
const panel = (y) => `<rect x="10" y="${y}" width="28" height="8.4" rx="2" fill="${C.front}"/><rect x="20" y="${y + 3.2}" width="8" height="2.4" rx="1.2" fill="${C.light}"/>`;
export default {
  name: "drawer-chest", label: "Chest of drawers", group: "Home & furniture", story: "Top drawer rolls out, a sock pokes up", color: C.base, accent: C.sock,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(BODY, C, 0)}<path d="${HOLE}" fill="${C.shade}"/>
  ${solid(TOP, C, 1)}${gloss(8, 5.4, 12)}
  ${panel(20.8)}${panel(30.9)}
  <g data-part="drawer"><g data-part="sock"><path d="${SOCK}" fill="${C.sock}"/><rect class="dt" x="26.4" y="11" width="1.8" height="6" fill="${C.sockShade}"/></g>
    <rect class="sh" x="9" y="11" width="30" height="9.2" rx="2" fill="${C.shade}"/>${panel(10.8)}</g>
</svg>`,
  glyph: `
  <path d="${BODY}"/><path class="ko" d="${HOLE}"/><path d="${TOP}"/>
  <path class="gap" d="${front(20)}"/><path d="${front(20)}"/><path class="gap" d="M9 30.5 H39 A2 2 0 0 1 41 32.5 V39 A2 2 0 0 1 39 41 H9 A2 2 0 0 1 7 39 V32.5 A2 2 0 0 1 9 30.5 Z"/><path d="M9 30.5 H39 A2 2 0 0 1 41 32.5 V39 A2 2 0 0 1 39 41 H9 A2 2 0 0 1 7 39 V32.5 A2 2 0 0 1 9 30.5 Z"/>
  <rect class="ko" x="20" y="24" width="8" height="2.8" rx="1.4"/><rect class="ko" x="20" y="34.4" width="8" height="2.8" rx="1.4"/>
  <g data-part="drawer"><g data-part="sock"><path class="gap" d="${SOCK}"/><path d="${SOCK}"/></g>
    <path class="gap" d="${front(9.5)}"/><path d="${front(9.5)}"/><rect class="ko" x="20" y="13.4" width="8" height="2.8" rx="1.4"/></g>`,
  line: `
  <path class="s" d="${BODY}"/><path class="s lt" d="${HOLE}"/><path class="s" d="${TOP}"/>
  <path d="M7.5 30.5 H40.5"/><path d="M21.5 25.5 H26.5 M21.5 36 H26.5"/>
  <g data-part="drawer"><g data-part="sock"><path class="s ac" d="${SOCK}"/></g>
    <path class="s" d="${front(9.5)}"/><path d="M21.5 15 H26.5"/></g>`,
  parts: { drawer: null, sock: "drawer" },
  motion: [
    { verb: "slide", part: "drawer", by: [0, 6], grow: 1.08, hold: 850, material: "drawer" },
    { verb: "slide", part: "sock", by: [0, -11], hold: 260, material: "none", sfx: "pop", delay: 260 },
  ],
  pen: { 0: [79.4, 7.4], 2: "M5.8 6.75 L42.2 6.75" },
};
