import { solid, gloss, waves } from "./kit.js";
const C = { base: "#FF6B6B", shade: "#D94848", light: "#FFD2D2" };
const BODY = "M17 22 H31 C34 22 35.5 23.5 36.2 26 L39.4 37 A3 3 0 0 1 36.5 41 H11.5 A3 3 0 0 1 8.6 37 L11.8 26 C12.5 23.5 14 22 17 22 Z";
const HANDSET = "M8 17 C8 11.5 15 9 24 9 C33 9 40 11.5 40 17 A2 2 0 0 1 38 19 H33 A2 2 0 0 1 31 17 V16.2 C31 14.8 28 14.2 24 14.2 C20 14.2 17 14.8 17 16.2 V17 A2 2 0 0 1 15 19 H10 A2 2 0 0 1 8 17 Z";
const dots = [[28.2, 32], [27, 35], [24, 36.2], [21, 35], [19.8, 32], [21, 29], [24, 27.8], [27, 29]]
  .map(([x, y]) => `<circle class="dt" cx="${x}" cy="${y}" r=".8" fill="${C.base}" opacity=".6"/>`).join("");
export default {
  name: "phone", label: "Desk phone", group: "Room", story: "Handset rattles: ring-ring", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${waves(C.shade, -2)}
  <rect class="dt" x="13" y="18" width="4" height="5" rx="1" fill="${C.shade}"/><rect class="dt" x="31" y="18" width="4" height="5" rx="1" fill="${C.shade}"/>
  ${solid(BODY, C)}
  <circle cx="24" cy="32" r="6" fill="${C.light}"/>${dots}<circle class="dt" cx="24" cy="32" r="2" fill="${C.base}"/>
  <g data-part="handset">${solid(HANDSET, C, 1.6)}${gloss(16, 11, 10)}</g>
</svg>`,
  glyph: `
  <g data-part="waveL" opacity="0">
    <path d="M8.27 14.05 A10.2 10.2 0 0 0 4.3 22.55 A1.2 1.2 0 0 0 6.7 22.45 A7.8 7.8 0 0 1 9.73 15.95 A1.2 1.2 0 0 0 8.27 14.05 Z"/>
    <path d="M4.62 9.19 A15.2 15.2 0 0 0 0.6 19.5 A1.2 1.2 0 0 0 3 19.5 A12.8 12.8 0 0 1 6.38 10.81 A1.2 1.2 0 0 0 4.62 9.19 Z"/></g>
  <g data-part="waveR" opacity="0">
    <path d="M39.73 14.05 A10.2 10.2 0 0 1 43.7 22.55 A1.2 1.2 0 0 1 41.3 22.45 A7.8 7.8 0 0 0 38.27 15.95 A1.2 1.2 0 0 1 39.73 14.05 Z"/>
    <path d="M43.38 9.19 A15.2 15.2 0 0 1 47.4 19.5 A1.2 1.2 0 0 1 45 19.5 A12.8 12.8 0 0 0 41.62 10.81 A1.2 1.2 0 0 1 43.38 9.19 Z"/></g>
  <rect class="dt" x="13.5" y="18" width="3.5" height="5" rx="1"/><rect class="dt" x="31" y="18" width="3.5" height="5" rx="1"/>
  <path d="${BODY}"/><circle class="ko" cx="24" cy="32" r="6"/><circle cx="24" cy="32" r="2.2"/>
  <g data-part="handset"><path d="${HANDSET}"/></g>`,
  line: `
  <g data-part="waveL" opacity="0"><path d="M9 15 A9 9 0 0 0 5.5 22.5"/><path d="M5.5 10 A14 14 0 0 0 1.8 19.5"/></g>
  <g data-part="waveR" opacity="0"><path d="M39 15 A9 9 0 0 1 42.5 22.5"/><path d="M42.5 10 A14 14 0 0 1 46.2 19.5"/></g>
  <path class="s" d="${BODY}"/><circle class="s lt" cx="24" cy="32" r="5.6"/><circle class="dot" cx="24" cy="32" r="1.8"/>
  <g data-part="handset"><path class="s" d="${HANDSET}" transform="translate(0 -1.5)"/></g>`,
  parts: { waveL: null, waveR: null, handset: null },
  motion: [{ verb: "ring", sfx: "phone-ring", part: "handset", pivot: [24, 19], style: "rattle", amp: 7, waves: ["waveL", "waveR"], tone: "phone" }],
  pen: { 4: [20, 6.4], 7: [28.4, 6.2] },
};
