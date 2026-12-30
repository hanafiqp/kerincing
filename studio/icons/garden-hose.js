import { solid } from "./kit.js";
const C = { base: "#3DB85C", shade: "#2A9446", light: "#D6F4DD", nozzle: "#FFC531", nozzleShade: "#E09E0A", water: "#3FA9F5" };
const f = (v) => +v.toFixed(2);
// A coiled garden hose; the free end runs off the top of the coil into a cone nozzle.
// The nozzle tips down and water falls from its mouth.
const disc = (cx, cy, r) => `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
const COIL = disc(18, 28.5, 14), HUB = disc(18, 28.5, 4.2);
// One visible wrap line between the hub and the rim makes the disc read as coiled hose.
const WRAP = disc(18, 28.5, 9.1);
// A ring: outer circle one way, inner circle the other way, so the middle stays filled (nonzero rule).
const WRAP_KO = `${disc(18, 28.5, 10.1)} M9.9 28.5 A8.1 8.1 0 1 1 26.1 28.5 A8.1 8.1 0 1 1 9.9 28.5 Z`;
// The free end, drawn behind the coil: only its top edge and end show.
const TAIL = "M18 14.5 H34 V20.5 H18 Z";
const NOZZLE = "M33 11.5 H35.5 L44 14.5 V20.5 L35.5 23.5 H33 A1.5 1.5 0 0 1 31.5 22 V13 A1.5 1.5 0 0 1 33 11.5 Z";
// A filled bar with round ends (the glyph layer has no strokes).
const bar = (x1, y1, x2, y2, w = 2.2) => { const L = Math.hypot(x2 - x1, y2 - y1), r = w / 2, nx = (-(y2 - y1) / L) * r, ny = ((x2 - x1) / L) * r;
  return `M${f(x1 + nx)} ${f(y1 + ny)} L${f(x2 + nx)} ${f(y2 + ny)} A${r} ${r} 0 0 0 ${f(x2 - nx)} ${f(y2 - ny)} L${f(x1 - nx)} ${f(y1 - ny)} A${r} ${r} 0 0 0 ${f(x1 + nx)} ${f(y1 + ny)} Z`; };
// Spray: two columns of drops under the mouth of the tipped nozzle.
const SPRAY = [[38, 28, 36.5, 43], [42.5, 27, 42.5, 43]];
const dashes = (x1, y1, x2, y2, n = 3) => Array.from({ length: n }, (_, i) => {
  const a = i / n, b = a + 0.55 / n;
  return `M${f(x1 + (x2 - x1) * a)} ${f(y1 + (y2 - y1) * a)} L${f(x1 + (x2 - x1) * b)} ${f(y1 + (y2 - y1) * b)}`;
}).join(" ");
const SPRAY_D = SPRAY.map((s) => dashes(...s)).join(" ");
export default {
  name: "garden-hose", label: "Garden hose", group: "Garden", story: "Nozzle tips down, water runs out", color: C.base, accent: "#4fb3ee",
  face: { x: 18, y: 28, s: 0.9 },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path data-part="spray" d="${SPRAY_D}" fill="none" stroke="${C.water}" stroke-width="2" stroke-linecap="round" opacity="0"/>
  <path d="${TAIL}" fill="${C.shade}"/>
  ${solid(COIL, C, 1.4)}
  <path d="${WRAP}" fill="none" stroke="${C.shade}" stroke-width="2"/>
  <path d="${HUB}" fill="${C.light}"/>
  <path class="hl" d="M6.5 25.5 A12 12 0 0 1 12.5 18.5" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="1.6" stroke-linecap="round"/>
  <g data-part="nozzle">${solid(NOZZLE, { base: C.nozzle, shade: C.nozzleShade }, 1)}</g>
</svg>`,
  glyph: `
  <g data-part="spray" opacity="0">${SPRAY.map((s) => dashes(...s).split(" M").map((seg, i) => {
    const [a, b] = (i ? "M" + seg : seg).slice(1).split(" L").map((p) => p.split(" ").map(Number));
    return `<path d="${bar(a[0], a[1], b[0], b[1], 2)}"/>`;
  }).join("")).join("")}</g>
  <path d="${TAIL}"/><path class="gap" d="${COIL}"/><path d="${COIL}"/><path class="ko" d="${WRAP_KO}"/><path class="ko" d="${HUB}"/>
  <g data-part="nozzle"><path class="gap" d="${NOZZLE}"/><path d="${NOZZLE}"/></g>`,
  line: `
  <g data-part="spray" class="liq" opacity="0"><path d="${SPRAY_D}"/></g>
  <path class="s" d="${TAIL}"/>
  <path class="s" d="${COIL}"/><path d="${WRAP}"/><path class="s lt" d="${HUB}"/>
  <g data-part="nozzle"><path class="s lt" d="${NOZZLE}"/></g>`,
  parts: { spray: null, nozzle: null },
  motion: [{ verb: "pour", sfx: "water", part: "nozzle", pivot: [32, 17.5], angle: 32, hold: 820, stream: "spray" }],
  pen: { 1: "M19.3 17.5 L32.7 17.5", 2: [36.8, 6.4] },
};
