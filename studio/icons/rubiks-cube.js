const C = { base: "#3B82F6", shade: "#2563D9", light: "#FFF3C4", side: "#FF7A1A", sideShade: "#D95E05" };
const f = (v) => +v.toFixed(2);
// An isometric cube: cream top, blue left face, orange right face, each split 3 x 3.
// The top layer (top face plus the upper band of both sides) is one part, so it can twist.
const T = [24, 4.5], L = [8, 13.5], R = [40, 13.5], M = [24, 22.5], LB = [8, 33.5], RB = [40, 33.5], B = [24, 42.5];
const H = 20 / 3; // one row of a side face
const dn = ([x, y], k) => [x, y + k * H];
const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const poly = (...p) => `M${p.map(([x, y]) => `${f(x)} ${f(y)}`).join(" L")} Z`;
const seg = (a, b) => `M${f(a[0])} ${f(a[1])} L${f(b[0])} ${f(b[1])}`;
const TOP = poly(T, R, M, L);
const BAND_L = poly(L, M, dn(M, 1), dn(L, 1));
const BAND_R = poly(M, R, dn(R, 1), dn(M, 1));
const LOW_L = poly(dn(L, 1), dn(M, 1), B, LB);
const LOW_R = poly(dn(M, 1), dn(R, 1), RB, B);
// Grid lines: on the top face, two each way; on each side, two uprights (split at the band) and one row line.
const topGrid = [1, 2].map((k) => seg(lerp(L, T, k / 3), lerp(M, R, k / 3)) + seg(lerp(L, M, k / 3), lerp(T, R, k / 3))).join(" ");
const up = (a, b, k, y0, y1) => { const p = lerp(a, b, k / 3); return seg(dn(p, y0), dn(p, y1)); };
const bandGrid = [1, 2].map((k) => up(L, M, k, 0, 1) + up(M, R, k, 0, 1)).join(" ") + seg(dn(L, 1), dn(M, 1)) + seg(dn(M, 1), dn(R, 1));
const lowGrid = [1, 2].map((k) => up(L, M, k, 1, 3) + up(M, R, k, 1, 3)).join(" ") + seg(dn(L, 2), dn(M, 2)) + seg(dn(M, 2), dn(R, 2));
// Glyph: solid faces; the cube's edges and the grid are cut out as thin bars (no strokes in the glyph layer).
// The 3 x 3 grid is decoration: at 24px and under the cube keeps three clean faces and the split top layer.
const bar = (a, b, w) => { const n = Math.hypot(b[0] - a[0], b[1] - a[1]), x = (-(b[1] - a[1]) / n) * w / 2, y = ((b[0] - a[0]) / n) * w / 2;
  return poly([a[0] + x, a[1] + y], [b[0] + x, b[1] + y], [b[0] - x, b[1] - y], [a[0] - x, a[1] - y]); };
const third = (a, b, c, d) => [1, 2].map((k) => bar(lerp(a, b, k / 3), lerp(c, d, k / 3), 1.5)).join(" ");
const LAYER = poly(T, R, dn(R, 1), dn(M, 1), dn(L, 1), L);
// Fun/line layers keep only the row lines on the sides (uprights there pushed navy ink over budget).
const lowRows = seg(dn(L, 2), dn(M, 2)) + seg(dn(M, 2), dn(R, 2));
const grid = (d, w, col) => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linejoin="round"/>`;
export default {
  name: "rubiks-cube", label: "Rubik's cube", group: "Games & toys", story: "Top layer twists back and forth, clicking", color: C.base, accent: C.side,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path class="sh" d="${poly(L, M, R, RB, B, LB)}" fill="${C.shade}" transform="translate(0 1.6)"/>
  <path d="${LOW_L}" fill="${C.base}"/><path d="${LOW_R}" fill="${C.side}"/>${grid(lowGrid, 1.4, "#1B2340")}
  <g data-part="layer"><path d="${TOP}" fill="${C.light}"/><path d="${BAND_L}" fill="${C.base}"/><path d="${BAND_R}" fill="${C.side}"/>
    ${grid(topGrid + bandGrid, 1.4, "#1B2340")}</g>
</svg>`,
  glyph: `
  <path d="${poly(dn(L, 1), dn(M, 1), dn(R, 1), RB, B, LB)}"/><path class="ko" d="${bar(dn(M, 1), B, 2)}"/>
  <path class="ko dt" d="${bar(dn(L, 2), dn(M, 2), 1.5)} ${bar(dn(M, 2), dn(R, 2), 1.5)} ${third(dn(L, 1), dn(M, 1), LB, B)} ${third(dn(M, 1), dn(R, 1), B, RB)}"/>
  <g data-part="layer"><path class="gap" d="${LAYER}"/><path d="${LAYER}"/>
    <path class="ko" d="${bar(L, M, 2)} ${bar(M, R, 2)} ${bar(M, dn(M, 1), 2)}"/>
    <path class="ko dt" d="${third(L, T, M, R)} ${third(L, M, T, R)} ${third(L, M, dn(L, 1), dn(M, 1))} ${third(M, R, dn(M, 1), dn(R, 1))}"/></g>`,
  line: `
  <path class="s" d="${LOW_L}"/><path class="s ac" d="${LOW_R}"/><path d="${lowRows}"/>
  <g data-part="layer"><path class="s lt" d="${TOP}"/><path class="s" d="${BAND_L}"/><path class="s ac" d="${BAND_R}"/><path d="${topGrid}"/></g>`,
  parts: { layer: null },
  // A quarter turn cannot be shown flat (spin only returns to rest on whole turns), so the layer
  // twists a little each way around the top-face centre, clicking on each swing.
  motion: [{ verb: "ring", part: "layer", pivot: [24, 13.5], style: "swing", amp: 11, cycles: 2, tone: "tick" }],
  pen: { 0: [37.4, 6.2], 1: [33.8, 6.2], 4: "M7.71 16.67 L24.29 26", 5: "M23.71 26 L40.29 16.67" },
};
