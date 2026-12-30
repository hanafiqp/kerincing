import { solid } from "./kit.js";
const C = { base: "#6CC24A", shade: "#4C9A2E", light: "#DDF5CC" };
// A leaf on the diagonal, mirror-even about the line from the stem (12, 36) to the tip (42, 6).
const LEAF = "M12 36 C7 24 22 7 42 6 C41 26 24 41 12 36 Z";
const RIB = "M14.5 33.5 L33 15";
const VEINS = "M19.5 28.5 L17.5 22.5 M19.5 28.5 L25.5 30.5 M25.5 22.5 L24.5 16 M25.5 22.5 L32 23.5";
const bar = (x1, y1, x2, y2, w = 2.4) => { const L = Math.hypot(x2 - x1, y2 - y1), r = w / 2, nx = (-(y2 - y1) / L) * r, ny = ((x2 - x1) / L) * r, f = (v) => +v.toFixed(2);
  return `<path d="M${f(x1 + nx)} ${f(y1 + ny)} L${f(x2 + nx)} ${f(y2 + ny)} A${r} ${r} 0 0 0 ${f(x2 - nx)} ${f(y2 - ny)} L${f(x1 - nx)} ${f(y1 - ny)} A${r} ${r} 0 0 0 ${f(x1 + nx)} ${f(y1 + ny)} Z"/>`; };
export default {
  name: "leaf", label: "Leaf", group: "Weather & nature", story: "Leaf flutters on its stem", color: C.base,
  body: "plant", size: 0.7,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="leaf">
    <path d="M13 35 L6.5 41.5" fill="none" stroke="${C.shade}" stroke-width="2.6" stroke-linecap="round"/>
    ${solid(LEAF, C, 1.5)}
    <path d="${RIB}" fill="none" stroke="${C.shade}" stroke-width="2" stroke-linecap="round"/>
    <path class="dt" d="${VEINS}" fill="none" stroke="${C.shade}" stroke-width="1.6" stroke-linecap="round"/>
    <path class="hl" d="M14 30 C13 22 21 12 30 9.5" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="2" stroke-linecap="round"/></g>
</svg>`,
  glyph: `
  <g data-part="leaf">${bar(13, 35, 6.5, 41.5, 2.8)}<path d="${LEAF}"/>
    ${bar(14.5, 33.5, 33, 15, 2).replace("<path", '<path class="ko"')}</g>`,
  line: `
  <g data-part="leaf"><path d="M12.5 35.5 L6.5 41.5"/><path class="s" d="${LEAF}"/><path d="${RIB}"/><path class="dt" d="${VEINS}"/></g>`,
  parts: { leaf: null },
  motion: [{ verb: "ring", sfx: "rustle", part: "leaf", pivot: [6.5, 41.5], amp: 12, cycles: 3, tone: "none" }],
  pen: { 1: [50.6, 6.8] },
};
