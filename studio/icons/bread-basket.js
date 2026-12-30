import { solid, gloss } from "./kit.js";
const C = { base: "#D98A3D", shade: "#A9621F", light: "#FFE7C7", bread: "#F4C46E", crust: "#D8963A", steam: "#E8D5BC" };
// Wicker bread basket with a round roll and a baguette. The warm baguette is lifted out and steam rises.
// A filled bar with round ends (used for the baguette in every layer).
const bar = (x1, y1, x2, y2, w) => { const L = Math.hypot(x2 - x1, y2 - y1), r = w / 2, nx = (-(y2 - y1) / L) * r, ny = ((x2 - x1) / L) * r, f = (v) => +v.toFixed(2);
  return `M${f(x1 + nx)} ${f(y1 + ny)} L${f(x2 + nx)} ${f(y2 + ny)} A${r} ${r} 0 0 0 ${f(x2 - nx)} ${f(y2 - ny)} L${f(x1 - nx)} ${f(y1 - ny)} A${r} ${r} 0 0 0 ${f(x1 + nx)} ${f(y1 + ny)} Z`; };
const BAGUETTE = bar(22, 23, 37, 7.5, 7);
const ROLL = "M8.5 24 C8.5 17.5 12.3 14.5 16.5 14.5 C20.7 14.5 24.5 17.5 24.5 24 Z";
const BASKET = "M7 25 H41 L37.8 39.8 A3 3 0 0 1 34.9 42.2 H13.1 A3 3 0 0 1 10.2 39.8 Z";
const RIM = "M6 22 H42 A2.25 2.25 0 0 1 42 26.5 H6 A2.25 2.25 0 0 1 6 22 Z";
const wispL = (x, y, h = 7.5, a = 2) => `M${x} ${y} C${x - a} ${y - h / 3} ${x + a} ${y - h * 0.53} ${x} ${y - h}`;
const wispG = (x, y, h = 7.5, a = 2, w = 1.2) =>
  `M${x - w} ${y} C${x - a - w} ${y - h / 3} ${x + a - w} ${y - h * 0.53} ${x - w} ${y - h} A${w} ${w} 0 0 1 ${x + w} ${y - h} ` +
  `C${x + a + w} ${y - h * 0.53} ${x - a + w} ${y - h / 3} ${x + w} ${y} A${w} ${w} 0 0 1 ${x - w} ${y} Z`;
const slash = (x, y) => `<path class="dt" d="M${x} ${y} l2.4 1.2" stroke="${C.crust}" stroke-width="1.6" stroke-linecap="round"/>`;
export default {
  name: "bread-basket", label: "Bread basket", group: "Restaurant & bar", story: "Warm baguette lifts out, steam puffs", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="steam" opacity="0" fill="none" stroke="${C.steam}" stroke-width="2.4" stroke-linecap="round">
    <path d="${wispL(13, 12, 7)}"/><path d="${wispL(19.5, 12, 7)}"/></g>
  <g data-part="baguette">${solid(BAGUETTE, { base: C.bread, shade: C.crust }, 1.2)}
    ${slash(31, 12)}${slash(27.5, 15.5)}</g>
  ${solid(ROLL, { base: C.bread, shade: C.crust }, 1.2)}
  ${gloss(12, 18, 4)}
  ${solid(BASKET, C, 1.6)}
  <path class="dt" d="M13 31 H35 M14.5 36.5 H33.5" stroke="${C.shade}" stroke-width="1.6" stroke-linecap="round" stroke-dasharray="3 2.5"/>
  <path d="${RIM}" fill="${C.shade}"/>
</svg>`,
  glyph: `
  <g data-part="steam" opacity="0"><path d="${wispG(13, 12, 7)}"/><path d="${wispG(19.5, 12, 7)}"/></g>
  <g data-part="baguette"><path d="${BAGUETTE}"/></g>
  <path class="gap" d="${ROLL}"/><path d="${ROLL}"/>
  <path class="gap" d="${BASKET}"/><path d="${BASKET}"/>
  <path class="gap" d="${RIM}"/><path d="${RIM}"/>`,
  line: `
  <g data-part="steam" opacity="0"><path d="${wispL(13, 12, 7)}"/><path d="${wispL(19.5, 12, 7)}"/></g>
  <g data-part="baguette"><path class="s lt" d="${BAGUETTE}"/></g>
  <path class="s lt" d="${ROLL}"/>
  <path class="s" d="${BASKET}"/><path class="dt" d="M14 33.5 H34"/>
  <path class="s" d="${RIM}"/>`,
  parts: { steam: null, baguette: null },
  motion: [
    { verb: "slide", sfx: "rustle", part: "baguette", by: [3, -5], hold: 450 },
    { verb: "light", glow: "steam", hold: 450, tone: "none", delay: 150 },
  ],
  pen: { 2: "M38.53 5.92 L20.47 24.58", 4: [40.4, 6.7], 6: "M42.95 24.25 L5.05 24.25" },
};
