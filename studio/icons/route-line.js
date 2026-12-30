import { solid, gloss } from "./kit.js";
const C = { base: "#F25C9A", shade: "#C73C77", light: "#FFE2EE", end: "#3BB4F2", endShade: "#1F8FD0" };
// A thick winding road from a start dot (bottom left) to a pin (top right). Three stops light up along it.
const P = [[10, 38], [30, 39], [17, 25], [35, 26]];
const at = (t) => { const u = 1 - t; const k = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t];
  return [0, 1].map((i) => k.reduce((a, c, j) => a + c * P[j][i], 0)); };
const tan = (t) => { const u = 1 - t; const k = [-3 * u * u, 3 * u * u - 6 * u * t, 6 * u * t - 3 * t * t, 3 * t * t];
  const v = [0, 1].map((i) => k.reduce((a, c, j) => a + c * P[j][i], 0)); const L = Math.hypot(...v); return [v[0] / L, v[1] / L]; };
const f = (v) => +v.toFixed(2);
// Closed band of width w along the curve, with round ends (the glyph and fun layers need filled shapes).
const ribbon = (w, n = 18) => {
  const r = w / 2, L = [], R = [];
  for (let i = 0; i <= n; i++) { const t = i / n, [x, y] = at(t), [tx, ty] = tan(t); L.push([x - ty * r, y + tx * r]); R.push([x + ty * r, y - tx * r]); }
  const pt = ([x, y]) => `${f(x)} ${f(y)}`;
  return `M${pt(L[0])} ${L.slice(1).map((p) => `L${pt(p)}`).join(" ")} A${r} ${r} 0 0 0 ${pt(R[n])} ${R.slice(0, n).reverse().map((p) => `L${pt(p)}`).join(" ")} A${r} ${r} 0 0 0 ${pt(L[0])} Z`;
};
const ROAD = ribbon(7);
const STOPS = [["stop1", 0.28], ["stop2", 0.52], ["stop3", 0.76]].map(([n, t]) => [n, ...at(t).map(f)]);
const START = "M5.5 38 A4.5 4.5 0 1 0 14.5 38 A4.5 4.5 0 1 0 5.5 38 Z";
const PIN = "M36 29 C33 25.5 29 22 29 16 A7 7 0 0 1 43 16 C43 22 39 25.5 36 29 Z";
export default {
  name: "route-line", label: "Route", group: "Maps & places", story: "Stops light up along the road, pin pops", color: C.base, accent: C.end,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(ROAD, C, 1.4)}
  ${STOPS.map(([n, x, y]) => `<circle cx="${x}" cy="${y}" r="1.6" fill="${C.light}" opacity=".7"/><circle data-part="${n}" cx="${x}" cy="${y}" r="2.2" fill="#FFD84D" opacity="0"/>`).join("")}
  ${solid(START, { base: C.end, shade: C.endShade }, 1.2)}<circle cx="10" cy="38" r="1.8" fill="${C.light}"/>
  <g data-part="pin">${solid(PIN, { base: C.end, shade: C.endShade }, 1.2)}<circle cx="36" cy="16" r="2.6" fill="${C.light}"/></g>
</svg>`,
  glyph: `
  <path d="${ROAD}"/>
  ${STOPS.map(([n, x, y]) => `<circle data-part="${n}" class="lit" cx="${x}" cy="${y}" r="1.8" opacity="0"/>`).join("")}
  <path class="gap" d="${START}"/><path d="${START}"/><circle class="ko" cx="10" cy="38" r="1.8"/>
  <g data-part="pin"><path class="gap" d="${PIN}"/><path d="${PIN}"/><circle class="ko" cx="36" cy="16" r="2.6"/></g>`,
  line: `
  <path class="s" d="${ROAD}"/>
  ${STOPS.map(([n, x, y]) => `<circle data-part="${n}" class="lit" cx="${x}" cy="${y}" r="2" opacity="0"/>`).join("")}
  <path class="s ac" d="${START}"/>
  <g data-part="pin"><path class="s ac" d="${PIN}"/><circle class="s lt" cx="36" cy="16" r="2.6"/></g>`,
  parts: { stop1: null, stop2: null, stop3: null, pin: null },
  motion: [
    { verb: "light", sequence: ["stop1", "stop2", "stop3"], fill: true, hold: 500, tone: "ping" },
    { verb: "pop", part: "pin", scale: 1.3, origin: "50% 100%", delay: 700, tone: "none", sfx: "success" },
  ],
  pen: { 0: "M7.8 38.08 L13.64 37.88 Q15.53 37.82 17.34 37.29 L17.81 37.16 Q19.15 36.77 20.26 35.94 Q21.38 35.11 22.07 33.9 L24.13 30.29 Q24.77 29.18 25.7 28.3 Q26.62 27.42 27.83 26.98 L28.34 26.8 Q30.07 26.18 31.9 26.11 L37.01 25.9", 5: [30.8, 5.6] },
};
