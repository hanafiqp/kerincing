import { solid, gloss } from "./kit.js";
const C = { base: "#E5484D", shade: "#B42A32", light: "#FFD5D6", tyre: "#3A3F4B", lamp: "#FFE6A3", glow: "#FFD23F" };
// Side view, facing right. Wheel arches are cut 3 units wider than the tyres, so the outline never collides.
const BODY = "M4 26 A4 4 0 0 1 8 22 H10.5 L15 14 A3.5 3.5 0 0 1 18 12.5 H30 A3.5 3.5 0 0 1 32.8 13.9 L38 21.5 L41 22.3 A4 4 0 0 1 44 26.2 V32 A2 2 0 0 1 42 34 H41.5 A7.5 7.5 0 0 0 26.5 34 H21.5 A7.5 7.5 0 0 0 6.5 34 H6 A2 2 0 0 1 4 32 Z";
const WINDOW = "M18 20.5 L20.2 16.7 A1.5 1.5 0 0 1 21.5 16 H29.4 A1.5 1.5 0 0 1 30.6 16.6 L33.3 20.5 Z";
const wheel = (part, cx) => `<g data-part="${part}">
    <circle cx="${cx}" cy="34" r="4.5" fill="${C.tyre}"/>
    <rect class="dt" x="${cx - 0.8}" y="31" width="1.6" height="6" rx=".8" fill="${C.light}"/>
    <rect class="dt" x="${cx - 3}" y="33.2" width="6" height="1.6" rx=".8" fill="${C.light}"/></g>`;
// Taller window for the glyph/line layers, so it stays open under a thick ink line.
const WINDOW_L = "M17.2 21.5 L19.8 16.3 A1.5 1.5 0 0 1 21.1 15.5 H29.6 A1.5 1.5 0 0 1 30.8 16.1 L34.3 21.5 Z";
// Line layer (fun): no wheel arches; the tyres sit over a straight sill, which saves two arch outlines.
const BODY_L = "M4 26 A4 4 0 0 1 8 22 H10.5 L15 14 A3.5 3.5 0 0 1 18 12.5 H30 A3.5 3.5 0 0 1 32.8 13.9 L38 21.5 L41 22.3 A4 4 0 0 1 44 26.2 V32 A3 3 0 0 1 41 35 H7 A3 3 0 0 1 4 32 Z";
export default {
  name: "car", label: "Car", group: "Transport", story: "Wheels roll, headlight flashes on", color: C.base,
  body: "metal", size: 2.6,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(BODY, C, 1.5)}
  <path d="${WINDOW}" fill="${C.light}"/>
  <rect class="dt" x="25" y="16" width="1.8" height="4.5" fill="${C.base}"/>
  <rect class="dt" x="20" y="25" width="4" height="1.6" rx=".8" fill="${C.shade}"/>
  ${gloss(8, 24.5, 8)}
  <rect class="dt" x="39.5" y="24.6" width="3.5" height="3" rx="1.2" fill="${C.lamp}"/>
  <rect data-part="lamp" x="39.5" y="24.6" width="3.5" height="3" rx="1.2" fill="${C.glow}" opacity="0"/>
  ${wheel("wheelB", 14)}
  ${wheel("wheelF", 34)}
</svg>`,
  glyph: `
  <path d="${BODY}"/><path class="ko" d="${WINDOW_L}"/><rect class="dt" x="25" y="15.5" width="1.8" height="6"/>
  <rect class="ko dt" x="39.5" y="24.6" width="3.5" height="3" rx="1.2"/>
  <rect data-part="lamp" class="lit" x="39" y="24.2" width="4" height="3.8" rx="1.4" opacity="0"/>
  <g data-part="wheelB"><circle cx="14" cy="34" r="4.5"/><circle class="ko" cx="14" cy="34" r="1.6"/><rect class="ko dt" x="13.3" y="29.5" width="1.4" height="2.4"/></g>
  <g data-part="wheelF"><circle cx="34" cy="34" r="4.5"/><circle class="ko" cx="34" cy="34" r="1.6"/><rect class="ko dt" x="33.3" y="29.5" width="1.4" height="2.4"/></g>`,
  line: `
  <path class="s" d="${BODY_L}"/><path class="s lt" d="${WINDOW_L}"/>
  <circle class="dot" cx="40.5" cy="26" r="1"/>
  <circle data-part="lamp" class="lit" cx="40.5" cy="26" r="2.2" opacity="0"/>
  <g data-part="wheelB"><circle class="s lt" cx="14" cy="34" r="5"/><path d="M14 31 V32.5"/></g>
  <g data-part="wheelF"><circle class="s lt" cx="34" cy="34" r="5"/><path d="M34 31 V32.5"/></g>`,
  parts: { lamp: null, wheelB: null, wheelF: null },
  motion: [
    { verb: "spin", sfx: "engine", part: "wheelB", pivot: [14, 34], turns: 2, duration: 1000, sound: "whoosh" },
    { verb: "spin", part: "wheelF", pivot: [34, 34], turns: 2, duration: 1000, sound: "none" },
    { verb: "light", glow: "lamp", blink: 1, hold: 300, tone: "none", delay: 250 },
  ],
  pen: { 0: [24.2, 7.4], 1: "M33 18.5 L18.5 18.5" },
};
