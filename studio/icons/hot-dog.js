import { solid, gloss } from "./kit.js";
const C = { base: "#F2623F", shade: "#C2401F", light: "#FFE0D2" };
const B = { base: "#F7C57A", shade: "#D99B45" }; // bun
const MUSTARD = "#FFD23A";
// Side view: the back half of the bun, the sausage lying in it, the front half covering its lower side.
const BACK = "M14 13 H34 A6 6 0 0 1 40 19 V27 H8 V19 A6 6 0 0 1 14 13 Z";
const SAUSAGE = "M9 18 H39 A5 5 0 0 1 39 28 H9 A5 5 0 0 1 9 18 Z";
const FRONT = "M8 26 H40 V29 A8.5 8.5 0 0 1 31.5 37.5 H16.5 A8.5 8.5 0 0 1 8 29 Z";
// Mustard zigzag along the sausage: an open line, and a filled band for the glyph.
const zz = (x0, x1, y, n, a) => Array.from({ length: n + 1 }, (_, i) => [+(x0 + ((x1 - x0) * i) / n).toFixed(2), i % 2 ? y + a : y - a]);
const PTS = zz(13, 35, 22, 8, 1.2);
const ZIG = "M" + PTS.map(([x, y]) => `${x} ${y}`).join(" L");
const ZIG_G = "M" + PTS.map(([x, y]) => `${x} ${y - 1}`).join(" L") + " L" + [...PTS].reverse().map(([x, y]) => `${x} ${y + 1}`).join(" L") + " Z";
export default {
  name: "hot-dog", label: "Hot dog", group: "Food", story: "Sausage hops and sizzles, mustard squiggles on", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(BACK, B, 1.2)}
  <g data-part="sausage">${solid(SAUSAGE, C, 1.2)}
    ${gloss(12, 20, 8)}
    <path data-part="mustard" d="${ZIG}" opacity="0" fill="none" stroke="${MUSTARD}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></g>
  ${solid(FRONT, B, 1.4)}
  <rect class="dt" x="13" y="31" width="22" height="1.8" rx=".9" fill="#FFE2B0"/>
</svg>`,
  glyph: `
  <path d="${BACK}"/>
  <g data-part="sausage"><path class="gap" d="${SAUSAGE}"/><path d="${SAUSAGE}"/>
    <path data-part="mustard" class="ko" d="${ZIG_G}" opacity="0"/></g>
  <path class="gap" d="${FRONT}"/><path d="${FRONT}"/>`,
  line: `
  <path class="s lt" d="${BACK}"/>
  <g data-part="sausage"><path class="s" d="${SAUSAGE}"/>
    <path data-part="mustard" d="${ZIG}" opacity="0"/></g>
  <path class="s lt" d="${FRONT}"/>`,
  parts: { sausage: null, mustard: "sausage" },
  motion: [
    { verb: "slide", sfx: "sizzle", part: "sausage", by: [0, -2.5], hold: 260, material: "none" },
    { verb: "light", glow: "mustard", hold: 600, tone: "none", delay: 380 },
  ],
  pen: { 0: [12.2, 6.3], 3: [48.2, 6.2] },
};
