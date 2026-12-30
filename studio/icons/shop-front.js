import { solid, gloss } from "./kit.js";
const C = { base: "#FF6B8A", shade: "#D94468", light: "#FFE1E8", stripe: "#FFFFFF", sign: "#2FB8A0", signShade: "#1F8C79" };
// Shop front: name board, scalloped awning, a big window with an OPEN sign on a string, and a glass door.
const FACADE = "M9.5 8 H38.5 A2.5 2.5 0 0 1 41 10.5 V44 H7 V10.5 A2.5 2.5 0 0 1 9.5 8 Z";
const AWNING = "M5.5 14 H42.5 A1.5 1.5 0 0 1 44 15.5 V20.5 A3.333 3.333 0 0 1 37.333 20.5 A3.333 3.333 0 0 1 30.667 20.5 A3.333 3.333 0 0 1 24 20.5 A3.333 3.333 0 0 1 17.333 20.5 A3.333 3.333 0 0 1 10.667 20.5 A3.333 3.333 0 0 1 4 20.5 V15.5 A1.5 1.5 0 0 1 5.5 14 Z";
const WINDOW = `x="10" y="27" width="16" height="13" rx="2"`;
const DOOR = "M29 44 V29 A2 2 0 0 1 31 27 H36 A2 2 0 0 1 38 29 V44 Z";
const SIGN = `x="12.5" y="31" width="11" height="5.5" rx="1.6"`;
export default {
  name: "shop-front", label: "Shop", group: "Buildings", story: "OPEN sign swings as the door chime rings", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(FACADE, C, 1.4)}
  <rect ${WINDOW} fill="${C.light}"/>
  <path d="${DOOR}" fill="${C.light}"/><circle class="dt" cx="35.5" cy="36" r="1" fill="${C.shade}"/>
  <g data-part="sign">
    <path d="M14.5 31 L18 27.8 L21.5 31" fill="none" stroke="${C.shade}" stroke-width="1.6" stroke-linejoin="round"/>
    ${solid(`M14.1 31 H21.9 A1.6 1.6 0 0 1 23.5 32.6 V34.9 A1.6 1.6 0 0 1 21.9 36.5 H14.1 A1.6 1.6 0 0 1 12.5 34.9 V32.6 A1.6 1.6 0 0 1 14.1 31 Z`, { base: C.sign, shade: C.signShade }, 0.8)}
    <rect class="dt" x="14.5" y="33" width="7" height="1.6" rx=".8" fill="#fff" opacity=".8"/></g>
  ${solid(AWNING, { base: C.stripe, shade: C.shade }, 1.2)}
  <path d="M10.667 14 H17.333 V20.5 A3.333 3.333 0 0 1 10.667 20.5 Z M24 14 H30.667 V20.5 A3.333 3.333 0 0 1 24 20.5 Z M37.333 14 H42.5 A1.5 1.5 0 0 1 44 15.5 V20.5 A3.333 3.333 0 0 1 37.333 20.5 Z" fill="${C.base}"/>
  ${gloss(10, 10, 6)}
</svg>`,
  glyph: `
  <path d="${FACADE}"/><rect class="ko" ${WINDOW}/><path class="ko" d="${DOOR}"/>
  <g data-part="sign"><path d="M14 31.4 L18 27.6 L22 31.4 L20.6 31.4 L18 29 L15.4 31.4 Z"/><rect ${SIGN}/></g>
  <path class="gap" d="${AWNING}"/><path d="${AWNING}"/>`,
  line: `
  <path class="s" d="${FACADE}"/><rect class="s lt" ${WINDOW}/><path class="s lt" d="${DOOR}"/>
  <g data-part="sign"><path d="M15 31 L18 28.3 L21 31"/><rect class="s" ${SIGN}/></g>
  <path class="s" d="${AWNING}"/>`,
  parts: { sign: null },
  motion: [{ verb: "ring", part: "sign", pivot: [18, 27.8], style: "swing", amp: 14, cycles: 3, tone: "bell", pitch: 1568 }],
  pen: { 0: [19.4, 7.4] },
};
