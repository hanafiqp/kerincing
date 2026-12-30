import { solid, gloss } from "./kit.js";
const C = { base: "#8E5636", shade: "#673A20", light: "#F6E6D5", key: "#FFF8EE", black: "#3A2618", note: "#F2B53C" };
// Upright piano from the front: cabinet, a keyboard that sticks out on both sides, two feet.
const BODY = "M10 14 H38 A3 3 0 0 1 41 17 V38 H38.5 V41 A1 1 0 0 1 37.5 42 H35.5 A1 1 0 0 1 34.5 41 V38 H13.5 V41 A1 1 0 0 1 12.5 42 H10.5 A1 1 0 0 1 9.5 41 V38 H7 V17 A3 3 0 0 1 10 14 Z";
const NOTE = "M34.6 3.5 H36.2 C38.5 4.2 40 5.5 39.2 7.6 C38.6 6.4 37.6 5.9 36.2 5.9 V9.2 A2.6 2.1 -20 1 1 34.6 8.2 Z";
const sep = (x) => `<rect class="dt" x="${x - 0.3}" y="25" width=".6" height="7" fill="${C.light}"/>`;
export default {
  name: "piano", label: "Piano", group: "Leisure", story: "Key pressed, a note rings out", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path data-part="note" d="${NOTE}" fill="${C.note}" opacity="0"/>
  ${solid(BODY, C, 1.5)}
  <rect class="dt" x="18" y="17.5" width="12" height="4.5" rx="1" fill="${C.light}"/>
  <rect class="dt" x="20" y="19" width="8" height="1.4" rx=".7" fill="${C.base}" opacity=".4"/>
  <rect class="dt" x="11" y="34.5" width="26" height="2.5" rx="1.25" fill="${C.shade}" opacity=".6"/>
  ${gloss(10, 15.6, 8)}
  <rect class="sh" x="4" y="26.5" width="40" height="7" rx="1.5" fill="${C.shade}"/>
  <rect x="4" y="25" width="40" height="7" rx="1.5" fill="${C.key}"/>
  ${[9, 15.5, 19.75, 24, 28.25, 32.5, 39].map(sep).join("")}
  <path d="${[9, 15.5, 32.5, 39].map((x) => `M${x - 1.6} 25 h3.2 v4.6 a.8 .8 0 0 1 -.8 .8 h-1.6 a.8 .8 0 0 1 -.8 -.8 Z`).join(" ")}" fill="${C.black}"/>
  <g data-part="key"><path d="M22.4 25 h3.2 v4.6 a.8 .8 0 0 1 -.8 .8 h-1.6 a.8 .8 0 0 1 -.8 -.8 Z" fill="${C.black}"/></g>
</svg>`,
  glyph: `
  <path data-part="note" d="${NOTE}" opacity="0"/>
  <path d="${BODY}"/><rect class="ko dt" x="18" y="17.5" width="12" height="4.5" rx="1"/>
  <rect class="gap" x="4" y="25" width="40" height="7" rx="1.5"/><rect x="4" y="25" width="40" height="7" rx="1.5"/>
  <rect class="ko" x="5.8" y="26.6" width="36.4" height="3.8" rx=".8"/>
  <path d="${[9, 15.5, 32.5, 39].map((x) => `M${x - 1.6} 25 h3.2 v4.6 a.8 .8 0 0 1 -.8 .8 h-1.6 a.8 .8 0 0 1 -.8 -.8 Z`).join(" ")}"/>
  <g data-part="key"><path d="M22.4 25 h3.2 v4.6 a.8 .8 0 0 1 -.8 .8 h-1.6 a.8 .8 0 0 1 -.8 -.8 Z"/></g>`,
  line: `
  <path data-part="note" class="s" d="${NOTE}" opacity="0"/>
  <path class="s" d="${BODY}"/><rect class="s lt dt" x="18" y="17" width="12" height="5" rx="1"/>
  <rect class="s lt" x="4" y="25" width="40" height="7" rx="1.5"/>
  <path d="M9 25 V29.5 M15.5 25 V29.5 M32.5 25 V29.5 M39 25 V29.5"/>
  <g data-part="key"><path d="M24 25 V29.5"/></g>`,
  parts: { note: null, key: null },
  motion: [{ verb: "press", part: "key", depth: 1.4, glow: "note", ding: 784 }],
  pen: { 1: [18.8, 7.4], 2: "M19.3 19.5 L28.7 19.5", 3: "M5.3 28.5 L42.7 28.5" },
};
