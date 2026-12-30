import { solid } from "./kit.js";
const C = { base: "#14B8A6", shade: "#0E8F81", light: "#CFF7F1", beam: "#FF4D6D" };
// A fingertip print: an oval pad with three looped ridges around one core, off-centre like a real print.
// A red scan line sweeps down over it and back, then the print pops: matched.
const PAD = "M10 24 A14 19 0 1 0 38 24 A14 19 0 1 0 10 24 Z";
const CX = 24, CY = 25;
// One ridge: two legs and a round top. Band (filled) for svg/glyph, centre line for the line layer.
const band = (r, yl, yr, h = 1.2) =>
  `M${CX - r - h} ${yl} V${CY} A${r + h} ${r + h} 0 0 1 ${CX + r + h} ${CY} V${yr} H${CX + r - h} V${CY} A${r - h} ${r - h} 0 0 0 ${CX - r + h} ${CY} V${yl} Z`;
const line = (r, yl, yr) => `M${CX - r} ${yl} V${CY} A${r} ${r} 0 0 1 ${CX + r} ${CY} V${yr}`;
const RIDGES = [[3, 31, 29.5], [7, 36, 33], [11, 27.5, 29]];
const BEAM = `x="6" y="5" width="36" height="3" rx="1.5"`;
export default {
  name: "fingerprint", label: "Fingerprint", group: "Security", story: "Scan line sweeps, print matches", color: C.base, glowColor: C.beam,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="pad">${solid(PAD, C, 1.6)}
    ${RIDGES.map(([r, a, b]) => `<path d="${band(r, a, b)}" fill="${C.light}"/>`).join("")}
    <path class="hl" d="M14.5 17 A12 15 0 0 1 19 10.5" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="2" stroke-linecap="round"/></g>
  <g data-part="scan"><rect data-part="beam" ${BEAM} fill="${C.beam}" opacity="0"/></g>
</svg>`,
  glyph: `
  <g data-part="pad"><path d="${PAD}"/>${RIDGES.map(([r, a, b]) => `<path class="ko" d="${band(r, a, b)}"/>`).join("")}</g>
  <g data-part="scan"><rect data-part="beam" class="lit" ${BEAM} opacity="0"/></g>`,
  line: `
  <g data-part="pad"><path class="s" d="${PAD}"/>${RIDGES.map(([r, a, b]) => `<path d="${line(r, a, b)}"/>`).join("")}</g>
  <g data-part="scan"><rect data-part="beam" class="lit" ${BEAM} opacity="0"/></g>`,
  parts: { pad: null, scan: null, beam: "scan" },
  motion: [
    { verb: "slide", part: "scan", by: [0, 35], hold: 120, material: "none" },
    { verb: "light", sfx: "beep", glow: "beam", hold: 300, tone: "none" },
    { verb: "pop", sfx: "success", part: "pad", scale: 1.08, delay: 900 },
  ],
  pen: { 0: [59.6, 7.2] },
};
