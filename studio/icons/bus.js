import { solid, gloss } from "./kit.js";
const C = { base: "#8B5CF6", shade: "#6236C9", light: "#E4DAFF", door: "#A78BFA", dark: "#3B2A6B", tyre: "#3A3F4B", lamp: "#FFE6A3" };
// Side view, front on the right. Door sits ahead of the front wheel; arches are 3 units clear of the tyres.
const BODY = "M8 8 H39 A5 5 0 0 1 44 13 V32 A3 3 0 0 1 41 35 H34 A7 7 0 0 0 20 35 H19 A7 7 0 0 0 5 35 H4 V12 A4 4 0 0 1 8 8 Z";
const wheel = (part, cx) => `<g data-part="${part}">
    <circle cx="${cx}" cy="35" r="4" fill="${C.tyre}"/>
    <rect class="dt" x="${cx - 0.8}" y="32.3" width="1.6" height="5.4" rx=".8" fill="${C.light}"/></g>`;
// Rounder outline for the glyph/line layers: soft rear bottom corner.
const BODY_R = "M8 8 H39 A5 5 0 0 1 44 13 V32 A3 3 0 0 1 41 35 H34 A7 7 0 0 0 20 35 H19 A7 7 0 0 0 5 35 A1.5 1.5 0 0 1 4 33.5 V12 A4 4 0 0 1 8 8 Z";
export default {
  name: "bus", label: "Bus", group: "Transport", story: "Rolls in, stops, door folds open", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(BODY, C, 1.5)}
  <rect x="7" y="11" width="26" height="9" rx="2" fill="${C.light}"/>
  <rect class="dt" x="15.2" y="11" width="1.6" height="9" fill="${C.base}"/><rect class="dt" x="24.2" y="11" width="1.6" height="9" fill="${C.base}"/>
  <rect class="dt" x="7" y="23.5" width="26" height="1.6" rx=".8" fill="${C.shade}"/>
  ${gloss(8, 26.5, 10)}
  <rect x="36.5" y="11" width="4.5" height="21" rx="1.2" fill="${C.dark}"/>
  <g data-part="door">
    <rect x="36.5" y="11" width="4.5" height="21" rx="1.2" fill="${C.door}"/>
    <rect class="dt" x="37.4" y="12.5" width="2.7" height="7" rx=".8" fill="${C.light}"/></g>
  <rect class="dt" x="41.8" y="28" width="2.2" height="3" rx="1" fill="${C.lamp}"/>
  ${wheel("wheelB", 12)}
  ${wheel("wheelF", 27)}
</svg>`,
  glyph: `
  <path d="${BODY_R}"/>
  <rect class="ko" x="7" y="11" width="26" height="9" rx="3"/>
  <rect class="dt" x="15.2" y="11" width="1.6" height="9"/><rect class="dt" x="24.2" y="11" width="1.6" height="9"/>
  <rect class="ko dt" x="7" y="23.5" width="26" height="1.6" rx=".8"/>
  <rect class="ko" x="36.5" y="11" width="4.5" height="21" rx="1.2"/>
  <g data-part="door"><rect class="gap" x="36.5" y="11" width="4.5" height="21" rx="1.2"/><rect x="36.5" y="11" width="4.5" height="21" rx="1.2"/>
    <rect class="ko dt" x="37.4" y="12.5" width="2.7" height="7" rx=".8"/></g>
  <g data-part="wheelB"><circle cx="12" cy="35" r="4"/><circle class="ko" cx="12" cy="35" r="1.4"/></g>
  <g data-part="wheelF"><circle cx="27" cy="35" r="4"/><circle class="ko" cx="27" cy="35" r="1.4"/></g>`,
  line: `
  <path class="s" d="${BODY_R}"/>
  <rect class="s lt" x="7" y="11" width="26" height="9" rx="3"/>
  <path class="dt" d="M16 11 V20 M25 11 V20"/>
  <rect class="s lt" x="36.5" y="11" width="4.5" height="21" rx="2"/>
  <g data-part="door"><rect class="s" x="36.5" y="11" width="4.5" height="21" rx="2"/><path class="dt" d="M38.75 14 V19"/></g>
  <g data-part="wheelB"><circle class="s" cx="12" cy="35" r="3.5"/><circle class="dot" cx="12" cy="35" r="1"/></g>
  <g data-part="wheelF"><circle class="s" cx="27" cy="35" r="3.5"/><circle class="dot" cx="27" cy="35" r="1"/></g>`,
  parts: { door: null, wheelB: null, wheelF: null },
  motion: [
    { verb: "spin", sfx: "engine", part: "wheelB", pivot: [12, 35], turns: 1, duration: 700, sound: "whoosh" },
    { verb: "spin", part: "wheelF", pivot: [27, 35], turns: 1, duration: 700, sound: "none" },
    { verb: "open", part: "door", hinge: [41, 22], mode: "fold", axis: "x", fold: 0.2, hold: 500, material: "hard", delay: 850 },
  ],
};
