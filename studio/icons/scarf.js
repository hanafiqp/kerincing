import { solid } from "./kit.js";
const C = { base: "#F2614C", shade: "#C23F2C", light: "#FFF1DC", deep: "#8E2A1C" };
// Knitted scarf worn round a neck: one thick loop, two tails with cut fringe ends.
const LOOP = "M24 5 C34 5 41 8.4 41 13.4 C41 19 34 23 24 23 C14 23 7 19 7 13.4 C7 8.4 14 5 24 5 Z";
const HOLE = "M24 8.6 C30.4 8.6 34.6 10 34.6 12.2 C34.6 14.6 30.4 16 24 16 C17.6 16 13.4 14.6 13.4 12.2 C13.4 10 17.6 8.6 24 8.6 Z";
// Tail from (x, 16) down to y1, ending in three broad fringe teeth.
const tail = (x, w, y1) => `M${x} 16 H${x + w} V${y1} L${x + (w * 5) / 6} ${y1 + 3} L${x + (w * 2) / 3} ${y1} L${x + w / 2} ${y1 + 3} L${x + w / 3} ${y1} L${x + w / 6} ${y1 + 3} L${x} ${y1} Z`;
const FRONT = tail(24, 12, 40), BACK = tail(11, 11, 33);
export default {
  name: "scarf", label: "Scarf", group: "Clothing", story: "Scarf tails blow in the wind", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="back"><path d="${BACK}" fill="${C.shade}"/><rect x="11" y="26" width="11" height="4" fill="${C.light}"/></g>
  <g data-part="front"><path d="${FRONT}" fill="${C.base}"/><rect x="24" y="31.5" width="12" height="4.5" fill="${C.light}"/>
    <rect class="dt" x="24" y="27.4" width="12" height="1.8" fill="${C.shade}"/></g>
  ${solid(LOOP, C, 1.4)}<path d="${HOLE}" fill="${C.deep}"/>
  <path class="hl" d="M12 18 C15 19.8 19 20.4 23 20.5" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="1.8" stroke-linecap="round"/>
</svg>`,
  glyph: `
  <g data-part="back"><path d="${BACK}"/><rect class="ko" x="10" y="27" width="13" height="2.8"/></g>
  <g data-part="front"><path class="gap" d="${FRONT}"/><path d="${FRONT}"/><rect class="ko" x="23" y="32.4" width="14" height="3"/></g>
  <path class="gap" d="${LOOP}"/><path d="${LOOP}"/><path class="ko" d="${HOLE}"/>`,
  line: `
  <g data-part="back"><path class="s" d="${BACK}"/></g>
  <g data-part="front"><path class="s" d="${FRONT}"/><path class="s lt" d="M24 31 H36 V36 H24 Z"/></g>
  <path class="s" d="${LOOP}"/><path class="s lt" d="${HOLE}"/>`,
  parts: { back: null, front: null },
  motion: [{ verb: "ring", part: "front", pivot: [30, 17], amp: 15, cycles: 2, tone: "none", sfx: "wind", lag: { part: "back", pivot: [16.5, 17], amp: 13 } }],
  pen: { 2: "M25.3 33.5 L34.7 33.5", 3: [11, 6.2], 4: "M32.99 11.23 L31.55 11.73 Q30.1 12.23 28.58 12.23 L19.42 12.23 Q17.9 12.23 16.45 11.73 L15.01 11.23" },
};
