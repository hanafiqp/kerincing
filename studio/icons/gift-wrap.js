import { solid, gloss } from "./kit.js";
const C = { base: "#E64980", shade: "#B82A5E", light: "#FFE3EE", bow: "#FFC233", bowShade: "#D99A00" };
// Roll of wrapping paper: the roll lies across the top, a sheet hangs from it with a bow stuck on.
// The sheet unrolls downward, the roll's end turns, the bow pops.
const ROLL = "M9 5.5 H40 A4.5 4.5 0 0 1 40 14.5 H9 A4.5 4.5 0 0 1 9 5.5 Z";
const CAP = "M9 5.5 A4.5 4.5 0 1 1 9 14.5 A4.5 4.5 0 1 1 9 5.5 Z";
const SHEET = "M12 7 H40 V33 L36.5 31.5 L33 33 L29.5 31.5 L26 33 L22.5 31.5 L19 33 L15.5 31.5 L12 33 Z";
const BOW = "M26 25.5 L20.5 22 A1.8 1.8 0 0 0 18 23.6 V29.4 A1.8 1.8 0 0 0 20.5 31 L26 27.5 L31.5 31 A1.8 1.8 0 0 0 34 29.4 V23.6 A1.8 1.8 0 0 0 31.5 22 Z";
const stripes = [17, 23, 29, 35].map((x) => `<path class="dt" d="M${x} 15 l-3 6 h2.2 l3 -6 Z M${x} 23 l-3 6 h2.2 l3 -6 Z" fill="${C.light}" opacity=".55"/>`).join("");
export default {
  name: "gift-wrap", label: "Gift wrap", group: "Shopping", story: "Paper unrolls, the bow pops", color: C.base, accent: C.bow,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="sheet">${solid(SHEET, C, 1.4)}${stripes}
    <g data-part="bow">${solid(BOW, { base: C.bow, shade: C.bowShade }, 1)}<circle cx="26" cy="26.5" r="2.2" fill="${C.bowShade}"/></g></g>
  ${solid(ROLL, C, 1.4)}
  ${gloss(15, 7.4, 18)}
  <g data-part="cap"><path d="${CAP}" fill="${C.light}"/><circle cx="9" cy="10" r="1.8" fill="${C.shade}"/><rect x="8.2" y="6.4" width="1.6" height="2.2" rx=".8" fill="${C.shade}"/></g>
</svg>`,
  glyph: `
  <g data-part="sheet"><path d="${SHEET}"/>
    <g data-part="bow"><path class="ko" d="${BOW}"/><circle cx="26" cy="26.5" r="2"/></g></g>
  <path class="gap" d="${ROLL}"/><path d="${ROLL}"/>
  <g data-part="cap"><path class="gap" d="${CAP}"/><path class="ko" d="${CAP}"/><circle cx="9" cy="10" r="1.8"/><rect x="8.2" y="6.4" width="1.6" height="2.2" rx=".8"/></g>`,
  line: `
  <g data-part="sheet"><path class="s" d="${SHEET}"/>
    <g data-part="bow"><path class="s ac" d="${BOW}"/></g></g>
  <path class="s" d="${ROLL}"/>
  <g data-part="cap"><path class="s lt" d="${CAP}"/><circle class="dot" cx="9" cy="8.2" r="1"/></g>`,
  parts: { sheet: null, bow: "sheet", cap: null },
  motion: [
    { verb: "slide", sfx: "rustle", part: "sheet", by: [0, 7], hold: 380, material: "none" },
    { verb: "spin", part: "cap", pivot: [9, 10], turns: 1, duration: 420, sound: "none" },
    { verb: "pop", part: "bow", scale: 1.3, delay: 380 },
  ],
  pen: { 0: [42.8, 7.4], 2: [17.6, 6.5] },
};
