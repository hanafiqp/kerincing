import { solid } from "./kit.js";
const C = { base: "#F25B4B", shade: "#C93F31", light: "#FFDDD8", tyre: "#3A3F55", leaf: "#4CBF5A", leafShade: "#2F9A3F" };
const f = (v) => +v.toFixed(2);
// A wheelbarrow seen from the side, wheel at the front (left), handles at the back (right),
// carrying a leafy bush. It tips forward on its wheel axle, with a squeak (the wheel is the pivot, so it does not turn).
const TUB = "M8.5 21 H37 L31.4 33.4 A2 2 0 0 1 29.6 34.5 H15.6 A2 2 0 0 1 13.8 33.5 Z";
const BUSH = "M12 21.5 C10.5 16.5 14.5 13 18.5 15 C19.5 10 26 9 28 13.5 C31.5 12 35.5 15.5 34 21.5 Z";
const disc = (cx, cy, r) => `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
const WHEEL = disc(11, 36.5, 6.5);
// A filled bar with round ends (the glyph layer has no strokes).
const bar = (x1, y1, x2, y2, w = 2.2) => { const L = Math.hypot(x2 - x1, y2 - y1), r = w / 2, nx = (-(y2 - y1) / L) * r, ny = ((x2 - x1) / L) * r;
  return `M${f(x1 + nx)} ${f(y1 + ny)} L${f(x2 + nx)} ${f(y2 + ny)} A${r} ${r} 0 0 0 ${f(x2 - nx)} ${f(y2 - ny)} L${f(x1 - nx)} ${f(y1 - ny)} A${r} ${r} 0 0 0 ${f(x1 + nx)} ${f(y1 + ny)} Z`; };
const FRAME = [11, 36.5, 43, 25], LEG = [30, 32, 31.5, 42.5];
export default {
  name: "wheelbarrow", label: "Wheelbarrow", group: "Garden", story: "Barrow tips forward on a squeaky wheel", color: C.base, accent: C.leaf,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="barrow">
    <path d="${bar(...FRAME, 3)}" fill="${C.shade}"/><path d="${bar(...LEG, 3)}" fill="${C.shade}"/>
    <path d="${BUSH}" fill="${C.leaf}"/>
    <path class="dt" d="M17 19 q2 -2 4 0 M25 17.5 q2 -2 4 0" fill="none" stroke="${C.leafShade}" stroke-width="1.3" stroke-linecap="round"/>
    ${solid(TUB, C, 1.2)}
    <rect class="hl" x="14" y="23.5" width="12" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    <path d="${WHEEL}" fill="${C.tyre}"/><circle cx="11" cy="36.5" r="2.6" fill="${C.light}"/></g>
</svg>`,
  glyph: `
  <g data-part="barrow"><path d="${bar(...FRAME, 3)}"/><path d="${bar(...LEG, 3)}"/><path d="${BUSH}"/>
    <path class="gap" d="${TUB}"/><path d="${TUB}"/>
    <path class="gap" d="${WHEEL}"/><path d="${WHEEL}"/><circle class="ko" cx="11" cy="36.5" r="2.4"/></g>`,
  line: `
  <g data-part="barrow"><path d="M11 36.5 L43 25 M30 33 L31.5 42.5"/><path class="s ac" d="${BUSH}"/><path class="s" d="${TUB}"/>
    <path class="s" d="${WHEEL}"/><circle class="dot" cx="11" cy="36.5" r="1.5"/></g>`,
  parts: { barrow: null },
  motion: [{ verb: "pour", sfx: "squeak", sfxAt: 150, part: "barrow", pivot: [11, 36.5], angle: -14, hold: 480 }],
  pen: { 3: [12.2, 5.6] },
};
