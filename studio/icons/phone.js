import { solid, gloss, waves } from "./kit.js";
const C = { base: "#FF6B6B", shade: "#D94848", light: "#FFD2D2" };
const BODY = "M17 22 H31 C34 22 35.5 23.5 36.2 26 L39.4 37 A3 3 0 0 1 36.5 41 H11.5 A3 3 0 0 1 8.6 37 L11.8 26 C12.5 23.5 14 22 17 22 Z";
const HANDSET = "M8 17 C8 11.5 15 9 24 9 C33 9 40 11.5 40 17 A2 2 0 0 1 38 19 H33 A2 2 0 0 1 31 17 V16.2 C31 14.8 28 14.2 24 14.2 C20 14.2 17 14.8 17 16.2 V17 A2 2 0 0 1 15 19 H10 A2 2 0 0 1 8 17 Z";
const dots = [[28.2, 32], [27, 35], [24, 36.2], [21, 35], [19.8, 32], [21, 29], [24, 27.8], [27, 29]]
  .map(([x, y]) => `<circle cx="${x}" cy="${y}" r=".8" fill="${C.base}" opacity=".6"/>`).join("");
export default {
  name: "phone", label: "Desk phone", story: "Handset rattles: ring-ring", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${waves(C.shade, -2)}
  <rect x="13" y="18" width="4" height="5" rx="1" fill="${C.shade}"/><rect x="31" y="18" width="4" height="5" rx="1" fill="${C.shade}"/>
  ${solid(BODY, C)}
  <circle cx="24" cy="32" r="6" fill="${C.light}"/>${dots}<circle cx="24" cy="32" r="2" fill="${C.base}"/>
  <g data-part="handset">${solid(HANDSET, C, 1.6)}${gloss(16, 11, 10)}</g>
</svg>`,
  parts: { waveL: null, waveR: null, handset: null },
  motion: [{ verb: "ring", part: "handset", pivot: [24, 19], style: "rattle", amp: 7, waves: ["waveL", "waveR"], tone: "phone" }],
};
