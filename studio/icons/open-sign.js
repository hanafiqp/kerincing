import { solid, gloss } from "./kit.js";
const C = { base: "#7DBE31", shade: "#5C9420", light: "#E2F3C9", closed: "#E8574A", cord: "#5B6170" };
const BOARD = "M10 16 H38 A4 4 0 0 1 42 20 V35 A4 4 0 0 1 38 39 H10 A4 4 0 0 1 6 35 V20 A4 4 0 0 1 10 16 Z";
const PANEL = `x="10.5" y="21.5" width="27" height="13" rx="3"`;
// Line layer: a slightly bigger board round the same centre (24, 27.5), so fun has more green and less navy.
const BOARD_L = "M9.5 15 H38.5 A4.5 4.5 0 0 1 43 19.5 V35.5 A4.5 4.5 0 0 1 38.5 40 H9.5 A4.5 4.5 0 0 1 5 35.5 V19.5 A4.5 4.5 0 0 1 9.5 15 Z";
export default {
  name: "open-sign", label: "Open sign", group: "Front desk", story: "Sign flips to closed and back", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path d="M24 6 L11.5 18 M24 6 L36.5 18" fill="none" stroke="${C.cord}" stroke-width="2" stroke-linecap="round"/>
  <circle cx="24" cy="6" r="2.6" fill="${C.cord}"/>
  <g data-part="sign">${solid(BOARD, C)}
    <circle class="dt" cx="11.5" cy="18.8" r="1.1" fill="${C.shade}"/><circle class="dt" cx="36.5" cy="18.8" r="1.1" fill="${C.shade}"/>
    <rect ${PANEL} fill="${C.light}"/>
    <rect class="dt" x="14.5" y="25.5" width="19" height="2.4" rx="1.2" fill="${C.base}"/>
    <rect class="dt" x="17.5" y="29.5" width="13" height="2" rx="1" fill="${C.base}" opacity=".6"/>
    ${gloss(10, 18, 6)}</g>
  <g data-part="signBack" opacity="0"><path d="${BOARD}" fill="${C.closed}"/>
    <rect ${PANEL} fill="#FBD5D1"/><rect class="dt" x="15.5" y="27" width="17" height="2.4" rx="1.2" fill="${C.closed}"/></g>
</svg>`,
  glyph: `
  <rect x="16.55" y="3.35" width="2.4" height="17.3" rx="1.2" transform="rotate(46.2 17.75 12)"/>
  <rect x="29.05" y="3.35" width="2.4" height="17.3" rx="1.2" transform="rotate(-46.2 30.25 12)"/>
  <circle cx="24" cy="6" r="2.6"/>
  <g data-part="sign"><path class="gap" d="${BOARD}"/><path d="${BOARD}"/><rect class="ko" ${PANEL}/>
    <rect class="dt" x="14.5" y="25.5" width="19" height="2.4" rx="1.2"/><rect class="dt" x="17.5" y="29.5" width="13" height="2" rx="1"/></g>
  <g data-part="signBack" opacity="0"><path class="gap" d="${BOARD}"/><path d="${BOARD}"/><rect class="ko" x="15.5" y="26.3" width="17" height="3.4" rx="1.7"/></g>`,
  line: `
  <path d="M14 17 L24 9 L34 17"/>
  <g data-part="sign"><path class="s" d="${BOARD_L}"/><rect class="s lt" x="10" y="21" width="28" height="13" rx="3"/></g>
  <g data-part="signBack" opacity="0"><path class="s" d="${BOARD_L}"/><path d="M16 28 H32"/></g>`,
  parts: { sign: null, signBack: null },
  motion: [{ verb: "open", part: "sign", hinge: [24, 27.5], mode: "fold", axis: "x", fold: -1, back: "signBack", hold: 650, material: "paper" }],
  pen: { 1: [37.4, 7.4] },
};
