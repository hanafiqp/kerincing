import { solid, gloss } from "./kit.js";
const C = { base: "#4CC38A", shade: "#2E9C66", light: "#CFF5E1", back: "#36A874" };
// Two notes; the front one is held by its left edge and flutters.
const BACK = "M11 19 H40 A3 3 0 0 1 43 22 V35 A3 3 0 0 1 40 38 H11 A3 3 0 0 1 8 35 V22 A3 3 0 0 1 11 19 Z";
const NOTE = "M8 11 H37 A3 3 0 0 1 40 14 V29 A3 3 0 0 1 37 32 H8 A3 3 0 0 1 5 29 V14 A3 3 0 0 1 8 11 Z";
const corner = (x, y, cls = "dt") => `<circle class="${cls}" cx="${x}" cy="${y}" r="1.4"/>`;
export default {
  name: "banknote", label: "Banknote", group: "Payments", story: "Note flutters, held by one edge", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(BACK, { base: C.back, shade: C.shade }, 1.5)}
  <g data-part="note">${solid(NOTE, C, 1.5)}
    <rect class="dt" x="8" y="14" width="29" height="15" rx="1.6" fill="none" stroke="${C.light}" stroke-opacity=".7" stroke-width="1.2"/>
    <circle cx="22.5" cy="21.5" r="5" fill="${C.light}"/><circle class="dt" cx="22.5" cy="21.5" r="2.4" fill="${C.base}"/>
    <g fill="${C.light}">${corner(11, 17)}${corner(34, 26)}</g>
    ${gloss(9, 12.6, 7)}</g>
</svg>`,
  glyph: `
  <path d="${BACK}"/>
  <g data-part="note"><path class="gap" d="${NOTE}"/><path d="${NOTE}"/><circle class="ko" cx="22.5" cy="21.5" r="4.6"/>
    ${corner(11, 17, "ko dt")}${corner(34, 26, "ko dt")}</g>`,
  line: `
  <path class="s" d="${BACK}"/>
  <g data-part="note"><path class="s" d="${NOTE}"/><circle class="s lt" cx="22.5" cy="21.5" r="4.5"/>
    <path class="dt" d="M10 17 H12 M33 26 H35"/></g>`,
  parts: { note: null },
  motion: [{ verb: "ring", part: "note", pivot: [5, 21.5], style: "swing", amp: 9, cycles: 3, tone: "none", sfx: "rustle" }],
  pen: { 0: [53, 7.1], 1: [20, 7.3] },
};
