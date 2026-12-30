import { solid, gloss } from "./kit.js";
const C = { base: "#1FA5A5", shade: "#157878", light: "#CDEDED", check: "#F28C28" };
const M = { base: "#C3CBD6", shade: "#8E98A8" };
const BOARD = "M12.5 7 H35.5 A3.5 3.5 0 0 1 39 10.5 V40.5 A3.5 3.5 0 0 1 35.5 44 H12.5 A3.5 3.5 0 0 1 9 40.5 V10.5 A3.5 3.5 0 0 1 12.5 7 Z";
const CLIP = "M20 4 H28 A3 3 0 0 1 31 7 V9 A3 3 0 0 1 28 12 H20 A3 3 0 0 1 17 9 V7 A3 3 0 0 1 20 4 Z";
const row = (y, w) => `<rect class="dt" x="16" y="${y}" width="3.6" height="3.6" rx="1" fill="${C.light}"/><rect class="dt" x="22" y="${y + 0.7}" width="${w}" height="2.2" rx="1.1" fill="${C.light}"/>`;
export default {
  name: "clipboard", label: "Clipboard", group: "Front desk", story: "Clip lifts, sheet slides up, clip snaps", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(BOARD, C)}
  <g data-part="sheet"><rect x="13" y="10" width="22" height="30" rx="1.5" fill="#FFFEFA"/>
    ${row(17, 10)}${row(24, 8)}${row(31, 10)}
    <path d="M15.8 26 L17.8 28 L21.6 23.6" fill="none" stroke="${C.check}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></g>
  <g data-part="clip">${solid(CLIP, M, 1.4)}<circle class="dt" cx="24" cy="7" r="1.4" fill="${M.shade}"/></g>
  ${gloss(11.5, 41, 6)}
</svg>`,
  glyph: `
  <path d="${BOARD}"/>
  <g data-part="sheet"><rect class="ko" x="13" y="10" width="22" height="30" rx="3"/>
    <path d="M15.1 25.4 L16.6 23.9 L17.9 25.2 L21.1 21.6 L22.7 23 L17.9 28.3 Z"/>
    <rect class="dt" x="24" y="18" width="8" height="2.2" rx="1.1"/><rect class="dt" x="24" y="25" width="7" height="2.2" rx="1.1"/><rect class="dt" x="24" y="32" width="8" height="2.2" rx="1.1"/></g>
  <g data-part="clip"><path class="gap" d="${CLIP}"/><path d="${CLIP}"/><circle class="ko dt" cx="24" cy="7" r="1.4"/></g>`,
  line: `
  <path class="s" d="${BOARD}"/>
  <g data-part="sheet"><rect class="s lt" x="13" y="10" width="22" height="30" rx="3"/>
    <path d="M15.8 26 L17.8 28 L21.6 23.6"/><path class="dt" d="M24.5 19 H31.5 M24.5 33 H31.5"/></g>
  <g data-part="clip"><path class="s" d="${CLIP}"/></g>`,
  parts: { sheet: null, clip: null },
  motion: [{ verb: "open", part: "clip", hinge: [24, 4], mode: "fold", axis: "y", fold: 0.4, hold: 300, reveal: "sheet", revealBy: -3, material: "hard" }],
  pen: { 0: [30.2, 7.4], 1: 0 },
};
