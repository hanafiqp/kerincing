import { solid } from "./kit.js";
const C = { base: "#F0503F", shade: "#C7372A", light: "#FFE0DB", grass: "#5CC35A", grassShade: "#3E9E40", tyre: "#3A3F55" };
const f = (v) => +v.toFixed(2);
// Push mower seen from the side, facing right: a low deck with the engine block on top,
// two wheels, and a handle reaching back up-left to a grip.
const DECK = "M10 36.5 V32 A4 4 0 0 1 14 28 H36 C40.5 28 43.5 31 43.5 35 V36.5 A1.5 1.5 0 0 1 42 38 H11.5 A1.5 1.5 0 0 1 10 36.5 Z";
const ENGINE = "M18 29 V21 A2 2 0 0 1 20 19 H21.5 V16.5 A1.5 1.5 0 0 1 23 15 H28.5 A1.5 1.5 0 0 1 30 16.5 V19 H31.5 A2 2 0 0 1 33.5 21 V29 Z";
const disc = (cx, cy, r) => `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
const WHEEL_B = disc(16, 38.5, 5.5), WHEEL_F = disc(37.5, 38.5, 5.5);
// A filled bar with round ends (the glyph layer has no strokes).
const bar = (x1, y1, x2, y2, w = 2.2) => { const L = Math.hypot(x2 - x1, y2 - y1), r = w / 2, nx = (-(y2 - y1) / L) * r, ny = ((x2 - x1) / L) * r;
  return `M${f(x1 + nx)} ${f(y1 + ny)} L${f(x2 + nx)} ${f(y2 + ny)} A${r} ${r} 0 0 0 ${f(x2 - nx)} ${f(y2 - ny)} L${f(x1 - nx)} ${f(y1 - ny)} A${r} ${r} 0 0 0 ${f(x1 + nx)} ${f(y1 + ny)} Z`; };
const HANDLE = [13, 30, 6.5, 7.5], GRIP = [4.5, 8.5, 10.5, 6];
// A tuft of cut grass thrown up over the front of the deck while the engine runs (hidden at rest).
const CLIP = "M37.5 25.5 C36.5 21 35.5 17.5 33.5 14 C38 14.5 40 16.5 40.8 19 C41 15.5 42 12.5 44.5 9.5 C45.5 15.5 45.5 20.5 43.5 25.5 Z";
export default {
  name: "lawn-mower", label: "Lawn mower", group: "Garden", story: "Engine revs, grass clippings fly", color: C.base, accent: C.grass,
  face: { part: "mower", x: 26.5, y: 32, s: 0.7 },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path data-part="clippings" d="${CLIP}" fill="${C.grass}" opacity="0"/>
  <g data-part="mower">
    <path d="${bar(...HANDLE, 3)}" fill="${C.shade}"/><path d="${bar(...GRIP, 3.4)}" fill="${C.tyre}"/>
    <path d="${ENGINE}" fill="${C.light}"/>
    <rect class="dt" x="22" y="22" width="7.5" height="1.6" rx=".8" fill="${C.shade}" opacity=".5"/>
    ${solid(DECK, C, 1.4)}
    <rect class="hl" x="15" y="30.5" width="12" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    <path d="${WHEEL_B}" fill="${C.tyre}"/><path d="${WHEEL_F}" fill="${C.tyre}"/>
    <circle cx="16" cy="38.5" r="2.2" fill="${C.light}"/><circle cx="37.5" cy="38.5" r="2.2" fill="${C.light}"/></g>
</svg>`,
  glyph: `
  <path data-part="clippings" d="${CLIP}" opacity="0"/>
  <g data-part="mower"><path d="${bar(...HANDLE, 3)}"/><path d="${bar(...GRIP, 3.4)}"/>
    <path d="${ENGINE}"/><path class="gap" d="${DECK}"/><path d="${DECK}"/>
    <path class="gap" d="${WHEEL_B}"/><path d="${WHEEL_B}"/><path class="gap" d="${WHEEL_F}"/><path d="${WHEEL_F}"/>
    <circle class="ko" cx="16" cy="38.5" r="2"/><circle class="ko" cx="37.5" cy="38.5" r="2"/></g>`,
  line: `
  <path data-part="clippings" class="s ac" d="${CLIP}" opacity="0"/>
  <g data-part="mower"><path d="M13 30 L6.5 7.5 M5 8.3 L10 6.2"/>
    <path class="s lt" d="${ENGINE}"/><path class="s" d="${DECK}"/>
    <path class="s" d="${WHEEL_B}"/><path class="s" d="${WHEEL_F}"/>
    <circle class="dot" cx="16" cy="38.5" r="1.5"/><circle class="dot" cx="37.5" cy="38.5" r="1.5"/></g>`,
  parts: { clippings: null, mower: null },
  motion: [
    { verb: "ring", sfx: "engine", part: "mower", pivot: [27, 44], style: "rattle", amp: 2.5, tone: "none" },
    { verb: "light", glow: "clippings", hold: 420, tone: "none", delay: 180 },
    // The tuft fades out (light, 180 + 120 + 420 + 350 ms) before the slide springs back (180 + 300 + 600 ms).
    { verb: "slide", part: "clippings", by: [0, -5], hold: 600, material: "none", delay: 180 },
  ],
  pen: {},
};
