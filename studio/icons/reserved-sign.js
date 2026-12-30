import { solid, gloss } from "./kit.js";
const C = { base: "#E8445A", shade: "#B82640", light: "#FFE7EA", wood: "#C98B4F", woodShade: "#9A6430", star: "#FFC94D" };
// Table "reserved" card in a wooden holder. It is set down on the table: it rocks and ticks, then stands still.
const CARD = "M12.5 8 H35.5 A2 2 0 0 1 37.5 9.8 L40.5 37 A2 2 0 0 1 38.5 39 H9.5 A2 2 0 0 1 7.5 37 L10.5 9.8 A2 2 0 0 1 12.5 8 Z";
const LABEL = `x="13" y="20" width="22" height="10" rx="2.2"`;
const HOLDER = "M6 38 H42 A2 2 0 0 1 44 40 V42 A2 2 0 0 1 42 44 H6 A2 2 0 0 1 4 42 V40 A2 2 0 0 1 6 38 Z";
const STAR = "M24 10.8 L25.3 13.6 L28.3 13.9 L26 15.9 L26.7 18.9 L24 17.3 L21.3 18.9 L22 15.9 L19.7 13.9 L22.7 13.6 Z";
export default {
  name: "reserved-sign", label: "Reserved sign", group: "Restaurant & bar", story: "Card is set down, rocks and ticks", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="card">${solid(CARD, C, 0)}
    <path d="${STAR}" fill="${C.star}"/>
    <rect ${LABEL} fill="${C.light}"/>
    <rect class="dt" x="16" y="23" width="16" height="1.8" rx=".9" fill="${C.shade}"/><rect class="dt" x="18.5" y="26.2" width="11" height="1.6" rx=".8" fill="${C.base}" opacity=".6"/>
    ${gloss(14, 11, 4)}</g>
  ${solid(HOLDER, { base: C.wood, shade: C.woodShade }, 1.2)}
  <rect class="dt" x="8" y="40.2" width="32" height="1.4" rx=".7" fill="${C.woodShade}"/>
</svg>`,
  glyph: `
  <g data-part="card"><path d="${CARD}"/><path class="ko" d="${STAR}"/><rect class="ko" ${LABEL}/>
    <rect class="dt" x="16" y="23.5" width="16" height="2" rx="1"/></g>
  <path class="gap" d="${HOLDER}"/><path d="${HOLDER}"/>`,
  line: `
  <g data-part="card"><path class="s" d="${CARD}"/><rect class="s lt" ${LABEL}/><path class="dt" d="M17 25 H31"/></g>
  <path class="s" d="${HOLDER}"/>`,
  parts: { card: null },
  motion: [{ verb: "ring", part: "card", pivot: [24, 39], amp: 6, cycles: 2, tone: "tick" }],
  pen: { 0: [27.8, 7.4], 3: "M5.3 41 L42.7 41" },
};
