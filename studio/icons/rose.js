import { solid } from "./kit.js";
const C = { base: "#F2445B", shade: "#C92A41", light: "#FFD9DF", leaf: "#4CBF5A", leafShade: "#2F9A3F" };
// A single rose: a full bloom with a scalloped top and a spiral heart, on a stem with one leaf.
// The bloom throbs twice, like a heartbeat.
const BLOOM = "M24 29 C14 29 9.5 22 10.5 12.5 C14 8.5 17.5 8.5 19.8 10.5 C21 5.5 27 5.5 28.2 10.5 C30.5 8.5 34 8.5 37.5 12.5 C38.5 22 34 29 24 29 Z";
// The heart of the bloom: one spiral, from the outer petal inward.
const SPIRAL = [[17.5, 18], [17.5, 12.5, 30.5, 12.5, 30.5, 18], [30.5, 23.5, 21.5, 23.5, 21.5, 18.8]];
const SWIRL = `M${SPIRAL[0].join(" ")} C${SPIRAL[1].join(" ")} C${SPIRAL[2].join(" ")}`;
// The same spiral as a filled band (the glyph layer has no strokes).
const f = (v) => +v.toFixed(2);
const band = (w) => {
  const pts = [], a = [], b = [];
  for (const [k, c] of SPIRAL.slice(1).entries()) {
    const p0 = SPIRAL[k].slice(-2), P = [p0, c.slice(0, 2), c.slice(2, 4), c.slice(4)];
    for (let i = k ? 1 : 0; i <= 10; i++) { const t = i / 10, u = 1 - t; pts.push([0, 1].map((d) => u ** 3 * P[0][d] + 3 * u * u * t * P[1][d] + 3 * u * t * t * P[2][d] + t ** 3 * P[3][d])); }
  }
  pts.forEach(([x, y], i) => {
    const p = pts[Math.max(0, i - 1)], q = pts[Math.min(pts.length - 1, i + 1)], L = Math.hypot(q[0] - p[0], q[1] - p[1]);
    const nx = (-(q[1] - p[1]) / L) * (w / 2), ny = ((q[0] - p[0]) / L) * (w / 2);
    a.push(`${f(x + nx)} ${f(y + ny)}`); b.unshift(`${f(x - nx)} ${f(y - ny)}`);
  });
  return `M${[...a, ...b].join(" L")} Z`;
};
const LEAF = "M24 39 C27.5 31.5 35 30.5 41 33 C38 40.5 30.5 43 24 39 Z";
export default {
  name: "rose", label: "Rose", group: "Garden", story: "Bloom throbs twice like a heart", color: C.base, accent: C.leaf,
  face: { part: "bloom", x: 24, y: 24.8, s: 0.6 },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path d="M24 28 V43.5" fill="none" stroke="${C.leafShade}" stroke-width="2.6" stroke-linecap="round"/>
  <path class="dt" d="M24 36 l-2.8 -1.8" stroke="${C.leafShade}" stroke-width="1.6" stroke-linecap="round"/>
  <path d="${LEAF}" fill="${C.leaf}"/>
  <path class="dt" d="M27 37.8 Q31.5 34.5 37.5 34" fill="none" stroke="${C.leafShade}" stroke-width="1.2" stroke-linecap="round"/>
  <g data-part="bloom">${solid(BLOOM, C, 1.4)}
    <path d="${SWIRL}" fill="none" stroke="${C.shade}" stroke-width="2" stroke-linecap="round"/>
    <path class="hl" d="M14 20 Q13 17 13.5 14.5" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="1.6" stroke-linecap="round"/></g>
</svg>`,
  glyph: `
  <rect x="22.8" y="28" width="2.4" height="15.5" rx="1.2"/><path d="${LEAF}"/>
  <g data-part="bloom"><path class="gap" d="${BLOOM}"/><path d="${BLOOM}"/>
    <path class="ko" d="${band(2.4)}"/></g>`,
  line: `
  <path d="M24 29 V43.5"/><path class="s ac" d="${LEAF}"/>
  <g data-part="bloom"><path class="s" d="${BLOOM}"/><path d="${SWIRL}"/></g>`,
  parts: { bloom: null },
  motion: [{ verb: "pop", tone: "beat", part: "bloom", scale: 1.16, beats: 2, gap: 60, origin: "50% 80%" }],
  pen: { 1: "M39.39 32.72 L32.37 36.38 L25.09 37.49", 2: [60.2, 6.2] },
};
