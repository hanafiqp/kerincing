import { solid, gloss } from "./kit.js";
const C = { base: "#E8590C", shade: "#B8440A", light: "#FFE3CC", dome: "#DDE3EA", domeShade: "#AEB8C4", cup: "#FFF4E6", cupShade: "#E8CFB0", food: "#F5B82E", steam: "#C9D1DA" };
// Breakfast-in-bed tray on short legs: a small cloche and a cup on top.
const TRAY = "M4.5 30 A1.5 1.5 0 0 1 7.2 29.2 L8 31 H40 L40.8 29.2 A1.5 1.5 0 0 1 43.5 30 L42.5 33.6 A3 3 0 0 1 39.6 35.8 H8.4 A3 3 0 0 1 5.5 33.6 Z";
const LEGS = "M9 35 H13 L12 43 A1.5 1.5 0 0 1 9 43 Z M35 35 H39 V43 A1.5 1.5 0 0 1 36 43 Z";
const DOME = "M7.5 31 A10 10 0 0 1 27.5 31 Z";
const FOOD = "M11.5 31 C11.5 27 14.5 25 17.5 25 C20.5 25 23.5 27 23.5 31 Z";
const CUP = "M30 23 H39 V28 A3.5 3.5 0 0 1 35.5 31.5 H33.5 A3.5 3.5 0 0 1 30 28 Z";
const HANDLE = "M39 24.5 H40.5 A2 2 0 0 1 40.5 28.5 H38.5";
const wispL = (x, y, h = 6.5, a = 1.8) => `M${x} ${y} C${x - a} ${y - h / 3} ${x + a} ${y - h * 0.55} ${x} ${y - h}`;
const wispG = (x, y, h = 6.5, a = 1.8, w = 1.2) =>
  `M${x - w} ${y} C${x - a - w} ${y - h / 3} ${x + a - w} ${y - h * 0.55} ${x - w} ${y - h} A${w} ${w} 0 0 1 ${x + w} ${y - h} ` +
  `C${x + a + w} ${y - h * 0.55} ${x - a + w} ${y - h / 3} ${x + w} ${y} A${w} ${w} 0 0 1 ${x - w} ${y} Z`;
export default {
  name: "room-service-tray", label: "Room service tray", group: "Housekeeping", story: "Breakfast tray: cloche lifts, food steams", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path d="${LEGS}" fill="${C.shade}"/>
  <g data-part="steam" fill="none" stroke="${C.steam}" stroke-width="2.2" stroke-linecap="round"><path d="${wispL(14.5, 29.5, 6)}"/><path d="${wispL(20.5, 29.5, 6)}"/></g>
  <path d="${FOOD}" fill="${C.food}"/>
  <path d="${HANDLE}" fill="none" stroke="${C.cupShade}" stroke-width="2" stroke-linecap="round"/>
  ${solid(CUP, { base: C.cup, shade: C.cupShade }, 1)}
  <rect class="dt" x="30" y="23" width="9" height="2" fill="#8A5A3C"/>
  ${solid(TRAY, C, 1.4)}
  ${gloss(10, 32, 10)}
  <g data-part="lid">
    <circle cx="17.5" cy="19.5" r="2.4" fill="${C.domeShade}"/>
    ${solid(DOME, { base: C.dome, shade: C.domeShade }, 1.2)}
    <path class="hl" d="M11 28 A7 7 0 0 1 14.5 23.2" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="1.8" stroke-linecap="round"/></g>
</svg>`,
  glyph: `
  <path d="${LEGS}"/>
  <g data-part="steam"><path d="${wispG(14.5, 29.5, 6)}"/><path d="${wispG(20.5, 29.5, 6)}"/></g>
  <path class="gap" d="${FOOD}"/><path d="${FOOD}"/>
  <path d="M38.5 23.3 H40.5 A3.2 3.2 0 0 1 40.5 29.7 H38.5 V27.3 H40.5 A0.8 0.8 0 0 0 40.5 25.7 H38.5 Z"/><path d="${CUP}"/>
  <path class="gap" d="${TRAY}"/><path d="${TRAY}"/>
  <g data-part="lid"><circle cx="17.5" cy="19.5" r="2.6"/><path class="gap" d="${DOME}"/><path d="${DOME}"/></g>`,
  line: `
  <path d="M11 36 L10.5 43 M37 36 V43"/>
  <g data-part="steam"><path d="${wispL(14.5, 29.5, 6)}"/><path d="${wispL(20.5, 29.5, 6)}"/></g>
  <path class="s" d="${FOOD}"/>
  <path d="${HANDLE}"/><path class="s lt" d="${CUP}"/>
  <path class="s" d="${TRAY}"/>
  <g data-part="lid"><circle class="s lt" cx="17.5" cy="19.5" r="2.2"/><path class="s lt" d="${DOME}"/></g>`,
  parts: { steam: null, lid: null },
  motion: [{ verb: "open", part: "lid", hinge: [27.5, 31], angle: 22, lift: [1, -5], hold: 520, reveal: "steam", revealBy: -12, material: "hard" }],
  pen: { 6: [59, 6.5] },
};
