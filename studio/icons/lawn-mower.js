import { solid } from "./kit.js";
const C = { base: "#F0503F", shade: "#C7372A", light: "#FFE0DB", grass: "#5CC35A", grassShade: "#3E9E40", tyre: "#3A3F55" };
const f = (v) => +v.toFixed(2);
// Push mower seen from the side, facing right: a domed deck with the engine on top,
// two wheels, and a handle reaching back up-left to a grip.
const DECK = "M12.5 37 V32 C12.5 25.5 19 22.5 27 22.5 C35.5 22.5 42.5 26 42.5 32 V37 A1.5 1.5 0 0 1 41 38.5 H14 A1.5 1.5 0 0 1 12.5 37 Z";
const ENGINE = "M21.5 23 V18.5 A2 2 0 0 1 23.5 16.5 H31.5 A2 2 0 0 1 33.5 18.5 V23 Z";
const disc = (cx, cy, r) => `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
const WHEEL_B = disc(17.5, 38.5, 5.5), WHEEL_F = disc(37.5, 38.5, 5.5);
// A filled bar with round ends (the glyph layer has no strokes).
const bar = (x1, y1, x2, y2, w = 2.2) => { const L = Math.hypot(x2 - x1, y2 - y1), r = w / 2, nx = (-(y2 - y1) / L) * r, ny = ((x2 - x1) / L) * r;
  return `M${f(x1 + nx)} ${f(y1 + ny)} L${f(x2 + nx)} ${f(y2 + ny)} A${r} ${r} 0 0 0 ${f(x2 - nx)} ${f(y2 - ny)} L${f(x1 - nx)} ${f(y1 - ny)} A${r} ${r} 0 0 0 ${f(x1 + nx)} ${f(y1 + ny)} Z`; };
const HANDLE = [16, 27, 7, 8.5], GRIP = [4.5, 9.5, 10, 6.5];
// Grass clippings thrown up behind the deck while the engine runs (hidden at rest).
const CLIP = "M41 20.5 L43.5 15 L44 21 Z M36.5 15.5 L38.5 9 L40 15 Z M31 12 L32.5 6.5 L34.5 11.5 Z";
export default {
  name: "lawn-mower", label: "Lawn mower", group: "Garden", story: "Engine revs, grass clippings fly", color: C.base, accent: C.grass,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path data-part="clippings" d="${CLIP}" fill="${C.grass}" stroke="${C.grass}" stroke-width="1.4" stroke-linejoin="round" opacity="0"/>
  <g data-part="mower">
    <path d="${bar(...HANDLE, 3)}" fill="${C.shade}"/><path d="${bar(...GRIP, 3.4)}" fill="${C.tyre}"/>
    <path d="${ENGINE}" fill="${C.light}"/>
    <rect class="dt" x="24" y="19" width="7" height="1.6" rx=".8" fill="${C.shade}" opacity=".5"/>
    ${solid(DECK, C, 1.4)}
    <rect class="hl" x="18" y="26" width="10" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    <path d="${WHEEL_B}" fill="${C.tyre}"/><path d="${WHEEL_F}" fill="${C.tyre}"/>
    <circle cx="17.5" cy="38.5" r="2.2" fill="${C.light}"/><circle cx="37.5" cy="38.5" r="2.2" fill="${C.light}"/></g>
</svg>`,
  glyph: `
  <path data-part="clippings" d="${CLIP}" opacity="0"/>
  <g data-part="mower"><path d="${bar(...HANDLE, 3)}"/><path d="${bar(...GRIP, 3.4)}"/>
    <path d="${ENGINE}"/><path class="gap" d="${DECK}"/><path d="${DECK}"/>
    <path class="gap" d="${WHEEL_B}"/><path d="${WHEEL_B}"/><path class="gap" d="${WHEEL_F}"/><path d="${WHEEL_F}"/>
    <circle class="ko" cx="17.5" cy="38.5" r="2"/><circle class="ko" cx="37.5" cy="38.5" r="2"/></g>`,
  line: `
  <path data-part="clippings" class="s ac" d="${CLIP}" opacity="0"/>
  <g data-part="mower"><path d="M16 27 L7 8.5 M5 9.3 L9.6 6.8"/>
    <path class="s lt" d="${ENGINE}"/><path class="s" d="${DECK}"/>
    <path class="s" d="${WHEEL_B}"/><path class="s" d="${WHEEL_F}"/>
    <circle class="dot" cx="17.5" cy="38.5" r="1.5"/><circle class="dot" cx="37.5" cy="38.5" r="1.5"/></g>`,
  parts: { clippings: null, mower: null },
  motion: [
    { verb: "ring", sfx: "engine", part: "mower", pivot: [27, 44], style: "rattle", amp: 2.5, tone: "none" },
    { verb: "light", glow: "clippings", flicker: true, hold: 520, tone: "none", delay: 180 },
  ],
};
