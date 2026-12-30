import { solid, gloss } from "./kit.js";
const C = { base: "#FCC419", shade: "#D9A100", light: "#FFF3BF", stick: "#339AF0", strand: "#FFF8E8", strandShade: "#E3D5B8", water: "#4DABF7" };
// Mop bucket; the mop dunks along its handle and water splashes out both sides.
const BUCKET = "M8.5 22 H39.5 L37.3 39.6 A3 3 0 0 1 34.3 42.5 H13.7 A3 3 0 0 1 10.7 39.6 Z";
const RIM = "M8.25 19 H39.75 A2.25 2.25 0 0 1 42 21.25 V21.25 A2.25 2.25 0 0 1 39.75 23.5 H8.25 A2.25 2.25 0 0 1 6 21.25 V21.25 A2.25 2.25 0 0 1 8.25 19 Z";
const HEAD = "M15.5 21 C15.5 16.5 17 14.5 19 14.5 C20 12.8 22 12.5 23.5 13.5 C25 12.5 27.5 12.8 28.5 14.8 C30.5 15 31.5 17 31.5 21 Z";
const STICK = "M31.2 3.3 A1.5 1.5 0 0 1 33.7 4.9 L25.3 15.8 L22.9 14 Z";
const drop = (x, y) => `M${x} ${y - 3} C${x + 1.5} ${y - 1} ${x + 2} ${y} ${x + 2} ${y + 0.8} A2 2 0 0 1 ${x - 2} ${y + 0.8} C${x - 2} ${y} ${x - 1.5} ${y - 1} ${x} ${y - 3} Z`;
const splash = (part, a, b, kind) => `<g data-part="${part}" opacity="0"${kind === "svg" ? ` fill="${C.water}"` : ""}>` +
  `<path${kind === "line" ? ' class="s lt"' : ""} d="${drop(...a)}"/><path${kind === "line" ? ' class="s lt"' : ""} d="${drop(...b)}"/></g>`;
const L = [[7, 14.5], [11, 8.5]], R = [[39.5, 14], [36, 7.5]];
export default {
  name: "bucket-mop", label: "Mop and bucket", group: "Housekeeping", story: "Mop dunks, water splashes out", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${splash("splashL", L[0], L[1], "svg")}${splash("splashR", R[0], R[1], "svg")}
  <g data-part="bucket">
    <g data-part="mop"><path d="${STICK}" fill="${C.stick}"/>${solid(HEAD, { base: C.strand, shade: C.strandShade }, 0.8)}
      <path class="dt" d="M20 17 V21 M23.5 16 V21 M27 17 V21" fill="none" stroke="${C.strandShade}" stroke-width="1.4" stroke-linecap="round"/></g>
    ${solid(BUCKET, C, 1.5)}
    <rect class="dt" x="10" y="30" width="28" height="1.6" fill="${C.light}" opacity=".7"/>
    ${solid(RIM, C, 1.2)}
    ${gloss(10, 20, 9)}</g>
</svg>`,
  glyph: `
  ${splash("splashL", L[0], L[1], "glyph")}${splash("splashR", R[0], R[1], "glyph")}
  <g data-part="bucket">
    <g data-part="mop"><path d="${STICK}"/><path d="${HEAD}"/></g>
    <path class="gap" d="${BUCKET}"/><path d="${BUCKET}"/><rect class="ko dt" x="10" y="30" width="28" height="1.6"/>
    <path class="gap" d="${RIM}"/><path d="${RIM}"/></g>`,
  line: `
  ${splash("splashL", L[0], L[1], "line")}${splash("splashR", R[0], R[1], "line")}
  <g data-part="bucket">
    <g data-part="mop"><path d="M32.5 4.2 L24.5 14.5"/><path class="s lt" d="${HEAD}"/></g>
    <path class="s" d="${BUCKET}"/><path class="dt" d="M11.5 31 H36.5"/>
    <path class="s" d="${RIM}"/></g>`,
  parts: { splashL: null, splashR: null, bucket: null, mop: "bucket" },
  motion: [
    { verb: "slide", part: "mop", by: [-2.6, 3.2], hold: 140, material: "drawer" },
    { verb: "ring", part: "bucket", pivot: [24, 42.5], style: "rattle", amp: 2, tone: "none", waves: ["splashL", "splashR"], delay: 220 },
  ],
  pen: { 6: [37.4, 6.8], 8: "M40.7 21.25 L7.3 21.25" },
};
