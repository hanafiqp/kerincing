import { solid } from "./kit.js";
const C = { base: "#FF3B4E", shade: "#D11F35", light: "#FFD8DC", cuff: "#FFF4E2", cuffShade: "#E8CFAE" };
// Boxing glove drawn fist-up, then turned 90 degrees so it punches to the right:
// big padded fist, thumb along the top, cream cuff at the wrist.
const TURN = `transform="rotate(90 24 24)"`;
const MITT = "M15 31 C11.5 25 10.5 18 12.5 13 C15 6.5 22 4.5 28 5 C35.5 5.5 40 10 40 17 C40 23 37.5 27.5 34 31 Z";
const THUMB = "M17.5 28.5 C13 29 9 26 8.8 21.5 C8.6 17.5 11.5 15.5 14 16 C16.8 16.6 18.5 19.5 19.5 23 Z";
const CUFF = "M17 30 H33 A2.5 2.5 0 0 1 35.5 32.5 V40.5 A2.5 2.5 0 0 1 33 43 H17 A2.5 2.5 0 0 1 14.5 40.5 V32.5 A2.5 2.5 0 0 1 17 30 Z";
export default {
  name: "boxing-glove", label: "Boxing glove", group: "Sports", story: "Glove jabs forward and thumps", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="glove"><g ${TURN}>
    ${solid(CUFF, C, 1.2)}
    <rect x="14.5" y="34.5" width="21" height="4" fill="${C.cuff}"/>
    <g data-part="fist">${solid(MITT, C, 1.4)}${solid(THUMB, C, 0.8)}
      <path class="hl" d="M20 9.5 C23 8.3 27 8.2 30 9" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2" stroke-linecap="round"/></g></g></g>
</svg>`,
  glyph: `
  <g data-part="glove"><g ${TURN}>
    <path d="${CUFF}"/><rect class="ko" x="14.5" y="34.5" width="21" height="4"/>
    <g data-part="fist"><path class="gap" d="${MITT}"/><path d="${MITT}"/><path class="gap" d="${THUMB}"/><path d="${THUMB}"/></g></g></g>`,
  line: `
  <g data-part="glove"><g ${TURN}>
    <path class="s" d="${CUFF}"/><path class="s lt" d="M14.5 34.5 H35.5 V38.5 H14.5 Z"/>
    <g data-part="fist"><path class="s" d="${MITT}"/><path class="s" d="${THUMB}"/></g></g></g>`,
  parts: { glove: null, fist: "glove" },
  motion: [
    { verb: "slide", sfx: "swoosh", part: "glove", by: [4, 0], hold: 160, material: "none" },
    { verb: "pop", part: "fist", scale: 1.12, tone: "beat", delay: 200 },
  ],
  pen: { 1: "M15.8 36.5 L34.2 36.5", 2: [23.6, 6.6], 3: "M17.98 24.25 L14.18 22.55 L12.7 17.27" },
};
