import { solid, gloss } from "./kit.js";
const C = { base: "#3E9FBF", shade: "#2A7896", light: "#CDEBF5", leaf: "#4CC46A", leafShade: "#2E9A4B" };
const oval = (cx, cy, rx, ry) => `M${cx - rx} ${cy} A${rx} ${ry} 0 1 0 ${cx + rx} ${cy} A${rx} ${ry} 0 1 0 ${cx - rx} ${cy} Z`;
// Three smooth stones stacked, each one seated a little into the one below.
const BOTTOM = oval(24, 37.5, 18, 5.5), MIDDLE = oval(23.5, 28, 13, 4.8), TOP = oval(25, 19.5, 8.5, 4);
// A leaf from its base (bx, by) to its tip (tx, ty), w wide at the middle.
const leaf = (bx, by, tx, ty, w = 4.6) => {
  const mx = (bx + tx) / 2, my = (by + ty) / 2, L = Math.hypot(tx - bx, ty - by), nx = (-(ty - by) / L) * w, ny = ((tx - bx) / L) * w, f = (v) => +v.toFixed(2);
  return `M${bx} ${by} Q${f(mx + nx)} ${f(my + ny)} ${tx} ${ty} Q${f(mx - nx)} ${f(my - ny)} ${bx} ${by} Z`;
};
const LEAF_R = leaf(25.5, 15.8, 32, 8.5), LEAF_L = leaf(24.5, 15.8, 19, 7.5);
export default {
  name: "massage-stones", label: "Massage stones", group: "Spa & wellness", story: "Top stone wobbles, leaf sways, settles", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(BOTTOM, C, 1.6)}${gloss(12, 34, 9)}
  ${solid(MIDDLE, C, 1.4)}${gloss(15, 25.2, 7)}
  <g data-part="top">
    <g data-part="sprig"><path d="${LEAF_L}" fill="${C.leafShade}"/><path d="${LEAF_R}" fill="${C.leaf}"/>
      <path class="dt" d="M25.5 15.8 L30.5 10" fill="none" stroke="${C.leafShade}" stroke-width="1" stroke-linecap="round"/></g>
    ${solid(TOP, C, 1.2)}${gloss(20.5, 17, 5)}</g>
</svg>`,
  glyph: `
  <path d="${BOTTOM}"/>
  <path class="gap" d="${MIDDLE}"/><path d="${MIDDLE}"/>
  <g data-part="top">
    <g data-part="sprig"><path d="${LEAF_L}"/><path class="gap" d="${LEAF_R}"/><path d="${LEAF_R}"/></g>
    <path class="gap" d="${TOP}"/><path d="${TOP}"/><rect class="ko dt" x="20.5" y="17" width="5" height="1.6" rx=".8"/></g>`,
  line: `
  <path class="s" d="${BOTTOM}"/>
  <path class="s" d="${MIDDLE}"/>
  <g data-part="top">
    <g data-part="sprig"><path class="s" d="${LEAF_L}"/><path class="s" d="${LEAF_R}"/></g>
    <path class="s" d="${TOP}"/></g>
  <path class="dt" d="M12.5 35.5 Q15 34 18.5 33.8"/>`,
  parts: { top: null, sprig: "top" },
  motion: [{ verb: "ring", part: "top", pivot: [25, 23.5], amp: 7, cycles: 3, tone: "tick", lag: { part: "sprig", pivot: [25, 16], amp: 14 } }],
  pen: { 0: [28.4, 6], 1: [32.6, 5.6], 2: "M23.67 14.79 L19.61 8.66", 3: "M26.25 14.72 L31.02 9.37", 4: "M17.91 18.62 L21.45 19.06 Q25 19.5 28.55 19.06 L32.09 18.62" },
};
