import { solid, gloss } from "./kit.js";
const C = {base: "#FFC53D",shade: "#E0A000",light: "#FFF6D6",accent: "#F08C00",accentShade: "#C26F00"};
const BACK = "M7 8 H17.5 A2 2 0 0 1 19.2 9 L21 12 H38 A3 3 0 0 1 41 15 V38 H4 V11 A3 3 0 0 1 7 8 Z";
const FRONT = "M12.5 21 H41.5 A2 2 0 0 1 43.4 23.6 L38.4 40.9 A3 3 0 0 1 35.5 43 H6.6 A2.5 2.5 0 0 1 4.2 39.8 L9.6 23.1 A3 3 0 0 1 12.5 21 Z";
export default {
  name: "folder-open", label: "Open folder", group: "Files & documents", story: "Front flap tips open, papers rise", color: C.base, accent: C.accent,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(BACK, { base: C.accent, shade: C.accentShade }, 0)}
  <g data-part="sheet"><rect x="10" y="15" width="26" height="20" rx="2" fill="${C.light}"/>
    <rect class="dt" x="14" y="18.5" width="12" height="2.2" rx="1.1" fill="${C.shade}" opacity=".45"/></g>
  <g data-part="front">${solid(FRONT, C, 1.5)}${gloss(12, 24, 10)}</g>
</svg>`,
  glyph: `
  <path class="t2" d="${BACK}"/>
  <g data-part="sheet"><rect class="ko" x="10" y="15" width="26" height="20" rx="2"/></g>
  <g data-part="front"><path class="gap" d="${FRONT}"/><path d="${FRONT}"/></g>`,
  line: `
  <path class="s ac" d="${BACK}"/>
  <g data-part="sheet"><rect class="s lt" x="10" y="15" width="26" height="20" rx="2"/><path class="dt" d="M14.5 19 H26"/></g>
  <g data-part="front"><path class="s" d="${FRONT}"/></g>`,
  parts: { sheet: null, front: null },
  motion: [{ verb: "open", part: "front", hinge: [24, 43], mode: "fold", axis: "y", fold: 0.55, hold: 420, reveal: "sheet", revealBy: -6, material: "paper" }],
  pen: { 0: [1.4, 7.4], 3: [9.2, 7.4] },
};
