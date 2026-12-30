import { solid, gloss } from "./kit.js";
const C = { base: "#22C55E", shade: "#16994A", light: "#E9FFF0" };
const f = (n) => +n.toFixed(2);
// Polygon with every corner rounded (quadratic curve through the corner).
const round = (pts, r) => pts.map((p, i) => {
  const a = pts[(i + pts.length - 1) % pts.length], b = pts[(i + 1) % pts.length];
  const la = Math.hypot(a[0] - p[0], a[1] - p[1]), lb = Math.hypot(b[0] - p[0], b[1] - p[1]);
  const k = Math.min(r, la / 2, lb / 2);
  const p1 = [p[0] + ((a[0] - p[0]) * k) / la, p[1] + ((a[1] - p[1]) * k) / la];
  const p2 = [p[0] + ((b[0] - p[0]) * k) / lb, p[1] + ((b[1] - p[1]) * k) / lb];
  return `${i ? "L" : "M"}${f(p1[0])} ${f(p1[1])} Q${f(p[0])} ${f(p[1])} ${f(p2[0])} ${f(p2[1])}`;
}).join(" ") + " Z";
const disc = (cx, cy, r) => `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
// A round button with a fat play triangle, nudged right so it looks centred.
const BUTTON = disc(24, 24, 19.5);
const TRI = round([[18.5, 13], [35, 24], [18.5, 35]], 3.4);
export default {
  name: "play-button", label: "Play", group: "Media controls", story: "Button clicks, triangle pops, music starts", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="button">${solid(BUTTON, C, 1.8)}
    <path class="hl" d="M11 20 A13.5 13.5 0 0 1 19 11.2" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="2" stroke-linecap="round"/>
    <g data-part="tri"><path d="${TRI}" fill="${C.light}"/></g></g>
</svg>`,
  glyph: `
  <g data-part="button"><path d="${BUTTON}"/><path data-part="tri" class="ko" d="${TRI}"/></g>`,
  line: `
  <g data-part="button"><path class="s" d="${BUTTON}"/><path data-part="tri" class="s lt" d="${TRI}"/></g>`,
  parts: { button: null, tri: "button" },
  motion: [
    { verb: "press", part: "button", depth: 1.6 },
    { verb: "pop", part: "tri", scale: 1.3, delay: 110, sfx: "music" },
  ],
  pen: { 0: [69.2, 7.4] },
};
