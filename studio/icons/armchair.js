import { solid, gloss } from "./kit.js";
const C = { base: "#E85D75", shade: "#C23F58", light: "#FFE7D6", leg: "#9A6330" };
// Front view of a rolled-arm armchair. The cream seat cushion sinks into the seat base when someone sits,
// stays down a moment, and springs back up (the whole chair squats a little with it).
const BACK = "M13 6 H35 A5 5 0 0 1 40 11 V29 H8 V11 A5 5 0 0 1 13 6 Z";
const ARM_L = "M8.5 18 A4.5 4.5 0 0 1 13 22.5 V36 A2 2 0 0 1 11 38 H6 A2 2 0 0 1 4 36 V22.5 A4.5 4.5 0 0 1 8.5 18 Z";
const ARM_R = "M39.5 18 A4.5 4.5 0 0 1 44 22.5 V36 A2 2 0 0 1 42 38 H37 A2 2 0 0 1 35 36 V22.5 A4.5 4.5 0 0 1 39.5 18 Z";
const BASE = "M11 31 H37 V38 H11 Z";
const SEAT = "M14.5 24.5 H33.5 A2.5 2.5 0 0 1 36 27 V32 H12 V27 A2.5 2.5 0 0 1 14.5 24.5 Z";
const LEGS = `<rect x="6" y="37" width="4" height="6" rx="1.5"/><rect x="38" y="37" width="4" height="6" rx="1.5"/>`;
export default {
  name: "armchair", label: "Armchair", group: "Home & furniture", story: "Seat sinks under a sitter, springs up", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="chair">
    <g fill="${C.leg}">${LEGS}</g>
    ${solid(BACK, C, 1)}
    <circle class="dt" cx="18" cy="15" r="1.2" fill="${C.shade}"/><circle class="dt" cx="30" cy="15" r="1.2" fill="${C.shade}"/>
    <g data-part="cushion"><path d="${SEAT}" fill="${C.light}"/>${gloss(16, 26.2, 10)}</g>
    <path d="${BASE}" fill="${C.shade}"/>
    ${solid(ARM_L, C, 1.2)}${solid(ARM_R, C, 1.2)}
    ${gloss(15, 9, 10)}</g>
</svg>`,
  glyph: `
  <g data-part="chair">${LEGS}
    <path d="${BACK}"/><circle class="ko dt" cx="18" cy="15" r="1.4"/><circle class="ko dt" cx="30" cy="15" r="1.4"/>
    <g data-part="cushion"><path class="gap" d="${SEAT}"/><path class="t2" d="${SEAT}"/></g>
    <path class="gap" d="${BASE}"/><path d="${BASE}"/>
    <path class="gap" d="${ARM_L}"/><path d="${ARM_L}"/><path class="gap" d="${ARM_R}"/><path d="${ARM_R}"/></g>`,
  line: `
  <g data-part="chair">
    <rect class="s" x="6" y="37" width="4" height="6" rx="1.5"/><rect class="s" x="38" y="37" width="4" height="6" rx="1.5"/>
    <path class="s" d="${BACK}"/><circle class="dot dt" cx="18" cy="15" r="1"/><circle class="dot dt" cx="30" cy="15" r="1"/>
    <g data-part="cushion"><path class="s lt" d="${SEAT}"/></g>
    <path class="s" d="${BASE}"/>
    <path class="s" d="${ARM_L}"/><path class="s" d="${ARM_R}"/></g>`,
  parts: { chair: null, cushion: "chair" },
  motion: [{ verb: "press", part: "cushion", depth: 2.6, hold: 420, squash: "chair", sfx: "boing", sfxAt: 40 }],
};
