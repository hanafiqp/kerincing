import { solid, gloss } from "./kit.js";
const C = { base: "#E85D75", shade: "#C23F58", light: "#FFE7D6", leg: "#9A6330" };
// Front view of a rolled-arm armchair. The cream seat cushion sinks into the seat base when someone sits,
// stays down a moment, and springs back up (the whole chair squats a little with it).
const BACK = "M16 4 H32 A6 6 0 0 1 38 10 V29 H10 V10 A6 6 0 0 1 16 4 Z";
const ARM_L = "M10 18 A4.5 4.5 0 0 1 14.5 22.5 V36.5 A2 2 0 0 1 12.5 38.5 H7.5 A2 2 0 0 1 5.5 36.5 V22.5 A4.5 4.5 0 0 1 10 18 Z";
const ARM_R = "M38 18 A4.5 4.5 0 0 1 42.5 22.5 V36.5 A2 2 0 0 1 40.5 38.5 H35.5 A2 2 0 0 1 33.5 36.5 V22.5 A4.5 4.5 0 0 1 38 18 Z";
const BASE = "M12.5 31.5 H35.5 V38.5 H12.5 Z";
const SEAT = "M16 24 H32 A2.5 2.5 0 0 1 34.5 26.5 V32 H13.5 V26.5 A2.5 2.5 0 0 1 16 24 Z";
const LEGS = `<rect x="7.5" y="37.5" width="4.5" height="6" rx="1.5"/><rect x="36" y="37.5" width="4.5" height="6" rx="1.5"/>`;
export default {
  name: "armchair", label: "Armchair", group: "Home & furniture", story: "Seat sinks under a sitter, springs up", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="chair">
    <g fill="${C.leg}">${LEGS}</g>
    ${solid(BACK, C, 1)}
    <g data-part="cushion"><path d="${SEAT}" fill="${C.light}"/>${gloss(17, 26, 10)}</g>
    <path d="${BASE}" fill="${C.shade}"/>
    ${solid(ARM_L, C, 1.2)}${solid(ARM_R, C, 1.2)}
    ${gloss(17, 7, 10)}</g>
</svg>`,
  glyph: `
  <g data-part="chair">${LEGS}
    <path d="${BACK}"/>
    <g data-part="cushion"><path class="gap" d="${SEAT}"/><path class="t2" d="${SEAT}"/></g>
    <path class="gap" d="${BASE}"/><path d="${BASE}"/>
    <path class="gap" d="${ARM_L}"/><path d="${ARM_L}"/><path class="gap" d="${ARM_R}"/><path d="${ARM_R}"/></g>`,
  line: `
  <g data-part="chair">
    <rect class="s" x="7.5" y="37.5" width="4.5" height="6" rx="1.5"/><rect class="s" x="36" y="37.5" width="4.5" height="6" rx="1.5"/>
    <path class="s" d="${BACK}"/>
    <g data-part="cushion"><path class="s lt" d="${SEAT}"/></g>
    <path class="s" d="${BASE}"/>
    <path class="s" d="${ARM_L}"/><path class="s" d="${ARM_R}"/></g>`,
  parts: { chair: null, cushion: "chair" },
  motion: [{ verb: "press", part: "cushion", depth: 2.6, hold: 420, squash: "chair", sfx: "boing", sfxAt: 40 }],
  pen: { 2: [19.4, 7], 4: "M13.8 35 L34.2 35" },
};
