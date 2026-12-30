import { solid, gloss } from "./kit.js";
const C = { base: "#0EA5E9", shade: "#0B7CB0", light: "#FFF8E8", ink: "#9DB3C4" };
// Portrait e-reader with a wide bottom bezel. The page folds away to its left edge and the next one springs in.
const BODY = "M13 4 H35 A4 4 0 0 1 39 8 V40 A4 4 0 0 1 35 44 H13 A4 4 0 0 1 9 40 V8 A4 4 0 0 1 13 4 Z";
const SCREEN = `x="13" y="8" width="22" height="28" rx="2"`;
const ROWS = [14, 19.5, 25, 30.5];
const rows = (paint) => ROWS.map((y, i) => `<rect${i > 1 ? ' class="dt"' : ""} x="16.5" y="${y - 1}" width="${i === 3 ? 9.5 : 15}" height="2" rx="1"${paint}/>`).join("");
// The next page under it: same rows, other lengths, so the turn shows.
const NEXT = [11, 15, 13, 8];
const next = (paint) => ROWS.map((y, i) => `<rect${i > 1 ? ' class="dt"' : ""} x="16.5" y="${y - 1}" width="${NEXT[i]}" height="2" rx="1"${paint}/>`).join("");
export default {
  name: "e-reader", label: "E-reader", group: "Devices", story: "Page folds away, next page", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(BODY, C, 1.6)}
  <rect ${SCREEN} fill="${C.light}"/>${next(` fill="${C.ink}"`)}
  <g data-part="page"><rect ${SCREEN} fill="${C.light}"/>${rows(` fill="${C.ink}"`)}</g>
  <rect class="dt" x="20" y="38.8" width="8" height="2" rx="1" fill="${C.shade}"/>
  ${gloss(12, 5.6, 6)}
</svg>`,
  glyph: `
  <path d="${BODY}"/><rect class="ko" ${SCREEN}/><rect class="ko dt" x="20" y="38.8" width="8" height="2" rx="1"/>${next("")}
  <g data-part="page"><rect class="ko" ${SCREEN}/>${rows("")}</g>`,
  line: `
  <path class="s" d="${BODY}"/><rect class="s lt" ${SCREEN}/><path d="M17 14 H27 M17 19.5 H31"/>
  <g data-part="page"><rect class="s lt" ${SCREEN}/><path d="M17 14 H31 M17 19.5 H31"/><path class="dt" d="M17 25 H31 M17 30.5 H25.5"/></g>`,
  parts: { page: null },
  motion: [{ verb: "open", sfx: "swoosh", part: "page", hinge: [13, 22], mode: "fold", axis: "x", fold: 0.06, hold: 140 }],
  pen: { 0: [29.6, 7.4] },
};
