import { solid, gloss } from "./kit.js";
const C = { base: "#F5B82E", shade: "#C68A10", light: "#FFE9AE", plate: "#EEF1F5", plateShade: "#C3CBD6", food: "#C0642F", steam: "#CBD3DD" };
const PLATE = "M6 36.5 H42 A2 2 0 0 1 42 40.5 H6 A2 2 0 0 1 6 36.5 Z";
const DOME = "M8 37 A16 16 0 0 1 40 37 Z";
const FOOD = "M13 37 C13 30.5 18 27.5 24 27.5 C30 27.5 35 30.5 35 37 Z";
const wispL = (x, y, h = 7.5, a = 2) => `M${x} ${y} C${x - a} ${y - h / 3} ${x + a} ${y - h * 0.53} ${x} ${y - h}`;
const wispG = (x, y, h = 7.5, a = 2, w = 1.2) =>
  `M${x - w} ${y} C${x - a - w} ${y - h / 3} ${x + a - w} ${y - h * 0.53} ${x - w} ${y - h} A${w} ${w} 0 0 1 ${x + w} ${y - h} ` +
  `C${x + a + w} ${y - h * 0.53} ${x - a + w} ${y - h / 3} ${x + w} ${y} A${w} ${w} 0 0 1 ${x - w} ${y} Z`;
const DOME_L = "M8 36 A16 16 0 0 1 40 36 Z";
const FOOD_L = "M13 36 C13 30.5 18 27.5 24 27.5 C30 27.5 35 30.5 35 36 Z";
const PLATE_L = "M6.5 36 H41.5 A2.5 2.5 0 0 1 41.5 41 H6.5 A2.5 2.5 0 0 1 6.5 36 Z";
export default {
  name: "cloche", label: "Room service", group: "Food & drink", story: "Dome lifts, hot dish steams", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(PLATE, { base: C.plate, shade: C.plateShade }, 1.6)}
  <g data-part="steam" fill="none" stroke="${C.steam}" stroke-width="2.4" stroke-linecap="round">
    <path d="M18 31 C16 28.5 20 27 18 24"/><path d="M24 30 C22 27.5 26 26 24 23"/><path d="M30 31 C28 28.5 32 27 30 24"/></g>
  <path d="${FOOD}" fill="${C.food}"/>
  <rect class="dt" x="16" y="31" width="16" height="2" rx="1" fill="#E58A4E"/>
  <g data-part="lid">
    ${solid(DOME, C, 1.4)}
    <rect x="22.5" y="19" width="3" height="3" fill="${C.shade}"/>
    <circle cx="24" cy="18" r="3" fill="${C.base}"/>
    <path class="hl" d="M13 31 A12 12 0 0 1 19 24" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2.2" stroke-linecap="round"/></g>
</svg>`,
  glyph: `
  <path d="${PLATE}"/>
  <g data-part="steam"><path d="${wispG(18, 31, 7)}"/><path d="${wispG(24, 30, 7)}"/><path d="${wispG(30, 31, 7)}"/></g>
  <path class="gap" d="${FOOD}"/><path d="${FOOD}"/>
  <g data-part="lid">
    <rect x="22.5" y="19" width="3" height="3"/><circle cx="24" cy="18" r="3"/>
    <path class="gap" d="${DOME}"/><path d="${DOME}"/>
    <path class="ko dt" d="M12.2 31.2 A12.6 12.6 0 0 1 18.5 23.6 A1.1 1.1 0 0 1 19.5 25.4 A10.4 10.4 0 0 0 14.2 31.6 A1.1 1.1 0 0 1 12.2 31.2 Z"/></g>`,
  line: `
  <path class="s lt" d="${PLATE_L}"/>
  <g data-part="steam"><path d="${wispL(18, 31, 7)}"/><path d="${wispL(24, 30, 7)}"/><path d="${wispL(30, 31, 7)}"/></g>
  <path class="s" d="${FOOD_L}"/>
  <g data-part="lid">
    <circle class="s" cx="24" cy="18" r="2.8"/>
    <path class="s" d="${DOME_L}"/>
    <path d="M13 31 A12 12 0 0 1 19 24"/></g>`,
  parts: { steam: null, lid: null },
  motion: [{ verb: "open", part: "lid", hinge: [40, 37], angle: 20, lift: [1, -5], hold: 520, reveal: "steam", revealBy: -12, material: "hard" }],
  pen: { 0: "M42.7 38.5 L5.3 38.5", 6: [34.4, 6.1] },
};
