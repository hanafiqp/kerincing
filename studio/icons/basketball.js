import { solid } from "./kit.js";
const C = { base: "#FF8A2B", shade: "#D9661A", light: "#FFE2C7", seam: "#7A3410" };
const disc = (cx, cy, r) => `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
const X = 24, Y = 26, R = 18;
const BALL = disc(X, Y, R);
// Basketball seams: one across the middle, one top to bottom, and the two curved side seams.
const SEAM_V = `M${X} ${Y - R} V${Y + R}`;
const SEAM_H = `M${X - R} ${Y} H${X + R}`;
const CURVE_L = "M12.5 12 C18.5 18 18.5 34 12.5 40";
const CURVE_R = "M35.5 12 C29.5 18 29.5 34 35.5 40";
// The curves as 2-unit bands for the glyph layer (no strokes there).
const band = (d, w) => {
  const n = d.match(/-?\d+(\.\d+)?/g).map(Number);
  const [x0, y0, a, b, c, e, x1, y1] = n;
  return `M${x0 - w} ${y0} C${a - w} ${b} ${c - w} ${e} ${x1 - w} ${y1} L${x1 + w} ${y1} C${c + w} ${e} ${a + w} ${b} ${x0 + w} ${y0} Z`;
};
export default {
  name: "basketball", label: "Basketball", group: "Sports", story: "Ball dribbles: a big bounce, a small one", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="ball">${solid(BALL, C, 1.6)}
    <path d="${SEAM_V} ${SEAM_H} ${CURVE_L} ${CURVE_R}" fill="none" stroke="${C.seam}" stroke-width="1.8" stroke-linecap="round"/>
    <path class="hl" d="M10.5 21 A14 14 0 0 1 15 14.5" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="2.2" stroke-linecap="round"/></g>
</svg>`,
  glyph: `
  <g data-part="ball"><path d="${BALL}"/>
    <rect class="ko" x="${X - 1}" y="${Y - R}" width="2" height="${2 * R}"/><rect class="ko" x="${X - R}" y="${Y - 1}" width="${2 * R}" height="2"/>
    <path class="ko" d="${band(CURVE_L, 1)}"/><path class="ko" d="${band(CURVE_R, 1)}"/></g>`,
  line: `
  <g data-part="ball"><path class="s" d="${BALL}"/><path d="${SEAM_V} ${SEAM_H}"/><path d="${CURVE_L} ${CURVE_R}"/></g>`,
  parts: { ball: null },
  motion: [
    { verb: "slide", sfx: "boing", part: "ball", by: [0, -7], hold: 40, material: "none" },
    { verb: "slide", sfx: "boing", part: "ball", by: [0, -3.5], hold: 20, material: "none", delay: 1000 },
  ],
  pen: { 0: [45.2, 7.4] },
};
