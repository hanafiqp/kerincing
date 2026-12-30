import { solid, gloss } from "./kit.js";
const C = { base: "#FFC21A", shade: "#D99A00", light: "#FFF1C2" };
const STEEL = { base: "#B4C3D8", shade: "#8798B0" };
// Cordless drill side on: motor housing level, chuck and bit to the left, pistol grip and battery below.
const HOUSING = "M18 9 H39 A4 4 0 0 1 43 13 V18 A4 4 0 0 1 39 22 H18 A3 3 0 0 1 15 19 V12 A3 3 0 0 1 18 9 Z";
const HANDLE = "M26 21 H36 L34.5 38 H25 Z";
const BATTERY = "M24 37 H39 A2 2 0 0 1 41 39 V42 A2 2 0 0 1 39 44 H24 A2 2 0 0 1 22 42 V39 A2 2 0 0 1 24 37 Z";
const CHUCK = "M10.5 12 H16.5 V20 H10.5 A1.5 1.5 0 0 1 9 18.5 V13.5 A1.5 1.5 0 0 1 10.5 12 Z";
const BIT = "M5 14 H10 V18 H5 L3 16 Z";
const TRIGGER = "M21.5 23 H26.5 V29 H23.5 A2 2 0 0 1 21.5 27 Z";
export default {
  name: "drill", label: "Drill", group: "Tools", story: "Trigger pulls, drill buzzes in bursts", color: C.base, accent: STEEL.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="drill">
    <path d="${BIT}" fill="${STEEL.shade}"/><path d="${CHUCK}" fill="${STEEL.base}"/>
    <rect class="dt" x="11.5" y="12" width="1.4" height="8" fill="${STEEL.shade}"/>
    <path data-part="trigger" d="${TRIGGER}" fill="${C.light}"/>
    ${solid(HANDLE, C, 0)}${solid(BATTERY, C, 1.2)}<rect class="dt" x="24" y="39.6" width="15" height="1.4" rx=".7" fill="${C.shade}"/>
    ${solid(HOUSING, C, 1.2)}${gloss(19, 11, 14)}
    <circle class="dt" cx="35" cy="16" r="1.5" fill="${C.shade}"/></g>
</svg>`,
  glyph: `
  <g data-part="drill"><path d="${BIT}"/><path d="${CHUCK}"/>
    <path data-part="trigger" d="${TRIGGER}"/>
    <path d="${HANDLE}"/><path class="gap" d="${BATTERY}"/><path d="${BATTERY}"/>
    <path class="gap" d="${HOUSING}"/><path d="${HOUSING}"/><circle class="ko dt" cx="35" cy="16" r="1.5"/></g>`,
  line: `
  <g data-part="drill"><path class="s ac" d="${BIT}"/><path class="s ac" d="${CHUCK}"/>
    <path data-part="trigger" class="s lt" d="${TRIGGER}"/>
    <path class="s" d="${HANDLE}"/><path class="s" d="${BATTERY}"/>
    <path class="s" d="${HOUSING}"/><circle class="dot dt" cx="35" cy="16" r="1"/></g>`,
  parts: { drill: null, trigger: "drill" },
  motion: [
    // The finger pulls the trigger back (lever about its top) and holds it through both bursts; press clicks on pull and release.
    { verb: "press", part: "trigger", hinge: [26.5, 23], angle: -14, hold: 900 },
    // Two buzzing bursts (rattle: 0-380 ms and 540-920 ms). No drill preset: buzz is the closest motor whine.
    { verb: "ring", part: "drill", pivot: [30, 30], style: "rattle", amp: 2.5, tone: "none", sfx: "motor", delay: 40 },
  ],
  pen: { 0: "M4.3 16 L8.7 16", 3: [15.8, 5.6], 5: [13.4, 5.8] },
};
