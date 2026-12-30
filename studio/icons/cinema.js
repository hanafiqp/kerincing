import { solid, gloss } from "./kit.js";
const C = { base: "#C04CD9", shade: "#9230AD", light: "#F6E2FB", board: "#FF5C8A", boardShade: "#D93A6A", off: "#FFE9B8", glow: "#FFD84D" };
// Picture palace: a peaked front, a marquee board with three bulbs that chase, double doors below.
const BODY = "M9.5 15.6 L22.6 7.5 A2.6 2.6 0 0 1 25.4 7.5 L38.5 15.6 A3 3 0 0 1 40 18.2 V44 H8 V18.2 A3 3 0 0 1 9.5 15.6 Z";
const BOARD = "M6.5 20 H41.5 A2.5 2.5 0 0 1 44 22.5 V27.5 A2.5 2.5 0 0 1 41.5 30 H6.5 A2.5 2.5 0 0 1 4 27.5 V22.5 A2.5 2.5 0 0 1 6.5 20 Z";
const BULBS = [["bulb1", 13], ["bulb2", 24], ["bulb3", 35]];
const DOOR = "M17 44 V36 A2.5 2.5 0 0 1 19.5 33.5 H28.5 A2.5 2.5 0 0 1 31 36 V44 Z";
export default {
  name: "cinema", label: "Cinema", group: "Buildings", story: "Marquee bulbs chase, the show begins", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(BODY, C, 1.4)}
  <circle class="dt" cx="24" cy="14" r="2.2" fill="${C.light}"/>
  <path d="${DOOR}" fill="${C.light}"/>
  <path class="dt" d="M24 33.5 V44" stroke="${C.base}" stroke-width="1.6"/>
  ${solid(BOARD, { base: C.board, shade: C.boardShade }, 1.2)}
  ${BULBS.map(([n, cx]) => `<circle cx="${cx}" cy="25" r="2.8" fill="${C.off}"/><circle data-part="${n}" cx="${cx}" cy="25" r="2.8" fill="${C.glow}" opacity="0"/>`).join("")}
  ${gloss(15, 17.4, 5)}
</svg>`,
  glyph: `
  <path d="${BODY}"/><path class="ko" d="${DOOR}"/>
  <path class="gap" d="${BOARD}"/><path d="${BOARD}"/>
  ${BULBS.map(([n, cx]) => `<circle class="ko" cx="${cx}" cy="25" r="2.8"/><circle data-part="${n}" cx="${cx}" cy="25" r="1.6" opacity="0"/>`).join("")}`,
  line: `
  <path class="s" d="${BODY}"/><path class="s lt" d="${DOOR}"/>
  <path class="s" d="${BOARD}"/>
  ${BULBS.map(([n, cx]) => `<circle class="s lt" cx="${cx}" cy="25" r="2.6"/><circle data-part="${n}" class="lit" cx="${cx}" cy="25" r="2.6" opacity="0"/>`).join("")}`,
  parts: { bulb1: null, bulb2: null, bulb3: null },
  motion: [{ verb: "light", sequence: ["bulb1", "bulb2", "bulb3"], hold: 500, tone: "none", sfx: "music" }],
  pen: { 0: [22.4, 7.4] },
};
