import { solid, gloss } from "./kit.js";
const C = { base: "#46B35A", shade: "#2F8C42", light: "#DDF5E0", hub: "#FFC83D", hubShade: "#D99E12", tyre: "#3A3F4B", smoke: "#C9D2DE" };
// Farm tractor, side view facing right: a cab with a big window over a huge back wheel,
// a long hood with an exhaust stack, a small front wheel. Wheels roll, the stack puffs smoke.
const BODY = "M9 11 A2.5 2.5 0 0 1 11.5 8.5 H22.5 A2.5 2.5 0 0 1 25 11 V19 H40.5 A2.5 2.5 0 0 1 43 21.5 V28 A2.5 2.5 0 0 1 40.5 30.5 H11.5 A2.5 2.5 0 0 1 9 28 Z";
const WINDOW = "M13 13.5 A1.5 1.5 0 0 1 14.5 12 H19.5 A1.5 1.5 0 0 1 21 13.5 V19.5 H13 Z";
const STACK = "M31.8 19.5 V12.5 A1.6 1.6 0 0 1 33.4 10.9 H34.6 A1.6 1.6 0 0 1 36.2 12.5 V19.5 Z";
const PUFF = "M29.6 6 A2.8 2.8 0 0 1 33.4 2.9 A3.1 3.1 0 0 1 38.7 5 A2.3 2.3 0 0 1 37.8 9.2 H31 A1.8 1.8 0 0 1 29.6 6 Z";
export default {
  name: "tractor", label: "Tractor", group: "Pets & farm", story: "Engine chugs, wheels roll, stack puffs", color: C.base, accent: C.hub, glowColor: "#ffffff",
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path d="${STACK}" fill="${C.tyre}"/>
  ${solid(BODY, C, 1.5)}
  <path d="${WINDOW}" fill="${C.light}"/>
  <rect class="dt" x="27" y="22" width="12" height="1.6" rx=".8" fill="${C.shade}"/><rect class="dt" x="27" y="25.5" width="12" height="1.6" rx=".8" fill="${C.shade}"/>
  ${gloss(28, 20.5, 9)}
  <path data-part="puff" d="${PUFF}" fill="${C.smoke}" opacity="0"/>
  <g data-part="wheelB"><circle cx="15" cy="33" r="10" fill="${C.tyre}"/><circle cx="15" cy="33" r="5" fill="${C.hub}"/>
    <rect x="14" y="27.5" width="2" height="4" rx="1" fill="${C.hubShade}"/></g>
  <g data-part="wheelF"><circle cx="37" cy="37" r="6" fill="${C.tyre}"/><circle cx="37" cy="37" r="2.8" fill="${C.hub}"/>
    <rect class="dt" x="36.3" y="33.6" width="1.4" height="2.4" rx=".7" fill="${C.hubShade}"/></g>
</svg>`,
  glyph: `
  <path d="${STACK}"/>
  <path d="${BODY}"/><path class="ko" d="${WINDOW}"/>
  <path data-part="puff" d="${PUFF}" opacity="0"/>
  <g data-part="wheelB"><circle class="gap" cx="15" cy="33" r="10"/><circle cx="15" cy="33" r="10"/><circle class="ko" cx="15" cy="33" r="5"/>
    <rect x="14" y="27.6" width="2" height="4" rx="1"/></g>
  <g data-part="wheelF"><circle class="gap" cx="37" cy="37" r="6"/><circle cx="37" cy="37" r="6"/><circle class="ko" cx="37" cy="37" r="2.6"/></g>`,
  line: `
  <path class="s" d="${STACK}"/>
  <path class="s" d="${BODY}"/><path class="s lt" d="${WINDOW}"/>
  <path data-part="puff" class="lit" d="${PUFF}" opacity="0"/>
  <g data-part="wheelB"><circle class="s lt" cx="15" cy="33" r="10"/><circle class="s ac" cx="15" cy="33" r="5"/>
    <path d="M15 24.5 V27"/></g>
  <g data-part="wheelF"><circle class="s lt" cx="37" cy="37" r="6"/><circle class="s ac" cx="37" cy="37" r="2.6"/></g>`,
  parts: { puff: null, wheelB: null, wheelF: null },
  face: { x: 33, y: 24, s: 0.8 },
  motion: [
    { verb: "spin", sfx: "engine", part: "wheelB", pivot: [15, 33], turns: 1, duration: 1100, sound: "none" },
    { verb: "spin", part: "wheelF", pivot: [37, 37], turns: 2, duration: 1100, sound: "none" },
    { verb: "light", glow: "puff", blink: 1, hold: 260, tone: "none", delay: 150 },
  ],
  pen: { 1: [5.6, 7.3], 4: [3.8, 5.6] },
};
