import { solid, gloss } from "./kit.js";
const C = { base: "#F2A93B", shade: "#C97F14", light: "#FFEFD2", leaf: "#5BBF5A", frame: "#C97F14" };
// A park bench: one wide backrest board, a seat slab, two sturdy legs. A leaf rests on the backrest.
const LEG_L = "M9 42 V30 H13.5 V42 A1 1 0 0 1 12.5 43 H10 A1 1 0 0 1 9 42 Z";
const LEG_R = "M34.5 30 H39 V42 A1 1 0 0 1 38 43 H35.5 A1 1 0 0 1 34.5 42 Z";
const BACK = "M9.5 12 H38.5 A2.5 2.5 0 0 1 41 14.5 V19.5 A2.5 2.5 0 0 1 38.5 22 H9.5 A2.5 2.5 0 0 1 7 19.5 V14.5 A2.5 2.5 0 0 1 9.5 12 Z";
const POSTS = "M10.5 22 H13.5 V25 H10.5 Z M34.5 22 H37.5 V25 H34.5 Z";
const SEAT = "M7 25 H41 A2 2 0 0 1 43 27 V28.5 A2 2 0 0 1 41 30.5 H7 A2 2 0 0 1 5 28.5 V27 A2 2 0 0 1 7 25 Z";
const LEAF = "M30 11.8 C30.5 7.5 34 5.5 38.5 6 C38.8 10 35.5 12.6 31 12.4 Z";
export default {
  name: "park-bench", label: "Park bench", group: "Maps & places", story: "Someone sits, it creaks, the leaf flutters", color: C.base, accent: C.leaf,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(LEG_L, { base: C.frame, shade: C.frame }, 0)}${solid(LEG_R, { base: C.frame, shade: C.frame }, 0)}
  <g data-part="seat">
    <path d="${POSTS}" fill="${C.frame}"/>
    ${solid(BACK, C, 1.2)}
    <rect class="dt" x="10" y="16.2" width="28" height="1.6" rx=".8" fill="${C.shade}" opacity=".6"/>
    ${solid(SEAT, C, 1.4)}
    ${gloss(10, 13.5, 12)}
    <g data-part="leaf"><path d="${LEAF}" fill="${C.leaf}"/><path class="dt" d="M31.5 11.6 L36.5 7.6" stroke="#3E9A3D" stroke-width="1.2" stroke-linecap="round"/></g></g>
</svg>`,
  glyph: `
  <path d="${LEG_L}"/><path d="${LEG_R}"/>
  <g data-part="seat"><path d="${POSTS}"/>
    <path class="gap" d="${BACK}"/><path d="${BACK}"/>
    <path class="gap" d="${SEAT}"/><path d="${SEAT}"/>
    <g data-part="leaf"><path class="gap" d="${LEAF}"/><path d="${LEAF}"/></g></g>`,
  line: `
  <path class="s" d="${LEG_L}"/><path class="s" d="${LEG_R}"/>
  <g data-part="seat"><path class="s" d="${POSTS}"/>
    <path class="s" d="${BACK}"/>
    <path class="s" d="${SEAT}"/>
    <g data-part="leaf"><path class="s ac" d="${LEAF}"/></g></g>`,
  parts: { seat: null, leaf: "seat" },
  motion: [
    { verb: "press", part: "seat", depth: 2, squash: "seat", hold: 250, sfx: "squeak" },
    { verb: "ring", part: "leaf", pivot: [31, 12], style: "swing", amp: 22, cycles: 2, tone: "none", delay: 120 },
  ],
  pen: { 0: "M11.25 41.7 L11.25 31.3", 1: "M36.75 31.3 L36.75 41.7", 2: "M12 22.9 L12 24.1 M11.4 23.5 L12.6 23.5 M35.4 23.5 L36.6 23.5 M36 22.9 L36 24.1", 3: [8, 6.2], 4: "M6.3 27.75 L41.7 27.75", 5: "M36.62 6.29 L35.78 7.52 Q34.95 8.75 33.64 9.45 L30.98 10.87" },
};
