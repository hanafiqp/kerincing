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
const LAYER = poly(T, R, dn(R, 1), dn(M, 1), dn(L, 1), L);
// Grid lines: on the top face, two each way; on each side, two uprights (split at the band) and one row line.
const topGrid = [1, 2].map((k) => seg(lerp(L, T, k / 3), lerp(M, R, k / 3)) + seg(lerp(L, M, k / 3), lerp(T, R, k / 3))).join(" ");
const up = (a, b, k, y0, y1) => { const p = lerp(a, b, k / 3); return seg(dn(p, y0), dn(p, y1)); };
const bandGrid = [1, 2].map((k) => up(L, M, k, 0, 1) + up(M, R, k, 0, 1)).join(" ");
const lowGrid = [1, 2].map((k) => up(L, M, k, 1, 3) + up(M, R, k, 1, 3)).join(" ") + seg(dn(L, 2), dn(M, 2)) + seg(dn(M, 2), dn(R, 2));
// Glyph: each face as 3 x 3 stickers with a small gap (no strokes in the glyph layer).
const face = (o, a, b) => (u, v) => [o[0] + a[0] * u + b[0] * v, o[1] + a[1] * u + b[1] * v];
const faceT = face(L, [T[0] - L[0], T[1] - L[1]], [M[0] - L[0], M[1] - L[1]]);
const faceL = face(L, [M[0] - L[0], M[1] - L[1]], [0, 20]);
const faceR = face(M, [R[0] - M[0], R[1] - M[1]], [0, 20]);
const stickers = (F, row, g = 0.05) => [0, 1, 2].map((c) => { const u0 = c / 3 + g, u1 = (c + 1) / 3 - g, v0 = row / 3 + g, v1 = (row + 1) / 3 - g;
  return `<path d="${poly(F(u0, v0), F(u1, v0), F(u1, v1), F(u0, v1))}"/>`; }).join("");
const grid = (d, w, col) => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`;
export default {
  name: "rubiks-cube", label: "Rubik's cube", group: "Games & toys", story: "Top layer twists back and forth, clicking", color: C.base, accent: C.side,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path class="sh" d="${poly(L, M, R, RB, B, LB)}" fill="${C.shade}" transform="translate(0 1.6)"/>
  <path d="${LOW_L}" fill="${C.base}"/><path d="${LOW_R}" fill="${C.side}"/>${grid(lowGrid, 1.4, "#1B2340")}
  <g data-part="layer"><path d="${TOP}" fill="${C.light}"/><path d="${BAND_L}" fill="${C.base}"/><path d="${BAND_R}" fill="${C.side}"/>
    ${grid(topGrid + bandGrid, 1.4, "#1B2340")}</g>
</svg>`,
  glyph: `
  ${[1, 2].map((r) => stickers(faceL, r) + stickers(faceR, r)).join("")}
  <g data-part="layer">${[0, 1, 2].map((r) => stickers(faceT, r)).join("")}${stickers(faceL, 0)}${stickers(faceR, 0)}</g>`,
  line: `
  <path class="s" d="${LOW_L}"/><path class="s ac" d="${LOW_R}"/><path d="${lowGrid}"/>
  <g data-part="layer"><path class="s lt" d="${TOP}"/><path class="s" d="${BAND_L}"/><path class="s ac" d="${BAND_R}"/><path d="${topGrid} ${bandGrid}"/></g>`,
  parts: { layer: null },
  // A quarter turn cannot be shown flat (spin only returns to rest on whole turns), so the layer
  // twists a little each way around the top-face centre, clicking on each swing.
  motion: [{ verb: "ring", part: "layer", pivot: [24, 13.5], style: "swing", amp: 11, cycles: 2, tone: "tick" }],
};
