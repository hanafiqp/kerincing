import { solid } from "./kit.js";
const C = { base: "#C77D3E", shade: "#985624", light: "#F8DDBF", stick: "#E7B878", stickShade: "#B8834A" };
// Kentongan: a hollow bamboo slit drum hung on a cord at the village guard post (pos ronda).
// The stick knocks its side: a hollow "tok" that calls the village.
const LOG = "M20.5 12 H27.5 A3.5 3.5 0 0 1 31 15.5 V39.5 A3.5 3.5 0 0 1 27.5 43 H20.5 A3.5 3.5 0 0 1 17 39.5 V15.5 A3.5 3.5 0 0 1 20.5 12 Z";
const SLIT = "M22.6 19.5 A1.6 1.6 0 0 1 25.4 19.5 V35.5 A1.6 1.6 0 0 1 22.6 35.5 Z";
// A straight stick as a filled rounded bar (glyph layer has no strokes).
const bar = (x1, y1, x2, y2, w = 3.2) => {
  const L = Math.hypot(x2 - x1, y2 - y1), a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI, cx = (x1 + x2) / 2, cy = (y1 + y2) / 2;
  return `x="${(cx - L / 2 - w / 2).toFixed(2)}" y="${(cy - w / 2).toFixed(2)}" width="${(L + w).toFixed(2)}" height="${w}" rx="${w / 2}" transform="rotate(${a.toFixed(2)} ${cx} ${cy})"`;
};
const STICK = [35.5, 21, 44, 29];
export default {
  name: "kentongan", label: "Kentongan", group: "Indonesia", story: "Stick knocks tok-tok, the drum swings", color: C.base,
  body: "wood", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="drum">
    <path d="M24 4 L21 12 M24 4 L27 12" fill="none" stroke="${C.shade}" stroke-width="1.6" stroke-linecap="round"/>
    <circle cx="24" cy="4.5" r="1.6" fill="${C.shade}"/>
    ${solid(LOG, C, 1.5)}
    <rect class="dt" x="17" y="16" width="14" height="1.6" fill="${C.shade}" opacity=".7"/>
    <rect class="dt" x="17" y="38" width="14" height="1.6" fill="${C.shade}" opacity=".7"/>
    <path d="${SLIT}" fill="${C.shade}"/>
    <rect class="hl" x="19" y="20" width="1.6" height="14" rx=".8" fill="#fff" opacity=".35"/></g>
  <g data-part="stick"><rect ${bar(...STICK)} fill="${C.stick}"/>
    <rect class="dt" ${bar(41, 26.5, 44, 29, 3.4)} fill="${C.stickShade}"/></g>
</svg>`,
  glyph: `
  <g data-part="drum"><path d="M23.2 4 L20 12 H22 L24 6.6 L26 12 H28 L24.8 4 Z"/><circle cx="24" cy="4.5" r="1.6"/>
    <path d="${LOG}"/><path class="ko" d="${SLIT}"/></g>
  <g data-part="stick"><rect ${bar(...STICK)}/></g>`,
  line: `
  <g data-part="drum"><path d="M21.5 12 L24 5.5 L26.5 12"/><path class="s" d="${LOG}"/><path class="s lt" d="${SLIT}"/></g>
  <g data-part="stick"><rect class="s" ${bar(...STICK)}/></g>`,
  parts: { drum: null, stick: null },
  motion: [
    { verb: "press", sfx: "chop", part: "stick", hinge: [44, 29], angle: -30, material: "stapler" },
    { verb: "ring", part: "drum", pivot: [24, 4.5], amp: 4, cycles: 2, tone: "none", delay: 90 },
  ],
  pen: { 1: [14, 6.2], 2: "M24 19.97 L24 35.03", 3: "M33.61 25 L45.88 25" },
};
