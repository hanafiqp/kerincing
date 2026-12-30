import { solid } from "./kit.js";
const C = { base: "#FF6B4A", shade: "#D94B2C", light: "#FFE0D6", bow: "#3FA9F5", string: "#8A6A5A" };
const f = (v) => +v.toFixed(2);
// A big diamond kite climbing to the top right, four panels in two colors,
// and a wavy tail with one bow. (No flying line: a second long line turned the icon navy in fun.)
const N = [43, 5], S = [16, 32], X = [33.3, 14.7], W = [24.3, 5.7], E = [42.3, 23.7]; // nose, tail end, spar crossing, wing tips
const poly = (...p) => `M${p.map(([x, y]) => `${x} ${y}`).join(" L")} Z`;
const KITE = poly(N, E, S, W);
const PANELS = [poly(N, E, X), poly(S, W, X)];
const CURVE = [S, [10, 33], [14, 39], [5.5, 43.5]];
const TAIL = `M${CURVE[0].join(" ")} C${CURVE.slice(1).map((p) => p.join(" ")).join(" ")}`;
// The tail as a filled ribbon (the glyph layer has no strokes).
const ribbon = ([a, b, c, d], w, n = 10) => {
  const side = (s) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n, u = 1 - t;
    const p = [0, 1].map((k) => u * u * u * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t * t * t * d[k]);
    const v = [0, 1].map((k) => u * u * (b[k] - a[k]) + 2 * u * t * (c[k] - b[k]) + t * t * (d[k] - c[k])), l = Math.hypot(...v);
    return [f(p[0] - (s * v[1] * w) / 2 / l), f(p[1] + (s * v[0] * w) / 2 / l)]; });
  return poly(...side(1), ...side(-1).reverse());
};
// Bow: one closed shape with a wide waist, so its color survives the outline; tied across the tail.
const BOW = "M0 -2 L5.6 -4.4 Q7.6 0 5.6 4.4 L0 2 L-5.6 4.4 Q-7.6 0 -5.6 -4.4 Z";
const tied = `transform="translate(11.7 36.6) rotate(45)"`;
export default {
  name: "kite", label: "Kite", group: "Games & toys", story: "Kite sways in the wind, tail flutters", color: C.base, accent: C.bow,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="kite">
    <g data-part="tail"><path d="${TAIL}" fill="none" stroke="${C.string}" stroke-width="1.8" stroke-linecap="round"/>
      <path d="${BOW}" ${tied} fill="${C.bow}"/></g>
    ${solid(KITE, C, 1.4)}
    ${PANELS.map((d) => `<path d="${d}" fill="${C.light}"/>`).join("")}</g>
</svg>`,
  glyph: `
  <g data-part="kite"><g data-part="tail"><path d="${ribbon(CURVE, 2)}"/><path class="gap" d="${BOW}" ${tied}/><path d="${BOW}" ${tied}/></g>
    <path d="${KITE}"/>${[[[40, 8.2], [39.6, 19.6], [34.8, 14.8]], [[20.3, 26.2], [25.2, 8.8], [31.7, 15.2]]].map((p) => `<path class="ko" d="${poly(...p)}"/>`).join("")}</g>`,
  line: `
  <g data-part="kite"><g data-part="tail"><path d="${TAIL}"/><path class="s ac" d="${BOW}" ${tied}/></g>
    <path class="s" d="${KITE}"/>${PANELS.map((d) => `<path class="s lt" d="${d}"/>`).join("")}</g>`,
  parts: { kite: null, tail: "kite" },
  // The kite sways about its spar crossing, where the line pulls; the tail trails it.
  motion: [{ verb: "ring", part: "kite", pivot: X, style: "swing", amp: 8, cycles: 3, tone: "none", sfx: "wind", lag: { part: "tail", pivot: S, amp: 18 } }],
  pen: { 2: [26.6, 6.6] },
};
