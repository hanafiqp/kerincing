import { solid, gloss } from "./kit.js";
const C = { base: "#26C6A6", shade: "#139C82", light: "#DDF7F0", cross: "#FF5A5F" };
// A tall middle block with two low wings; a round sign with the cross; the main door below it.
const BODY = "M17 7 H31 A2.5 2.5 0 0 1 33.5 9.5 V19 H40.5 A2.5 2.5 0 0 1 43 21.5 V44 H5 V21.5 A2.5 2.5 0 0 1 7.5 19 H14.5 V9.5 A2.5 2.5 0 0 1 17 7 Z";
const PLATE = `cx="24" cy="17.5" r="6.5"`;
const CROSS = "M22 12.8 H26 V15.5 H28.7 V19.5 H26 V22.2 H22 V19.5 H19.3 V15.5 H22 Z";
const WINS = [7.5, 36];
const win = (x, extra = "") => `<rect x="${x}" y="24" width="4.5" height="10" rx="1.6"${extra}/>`;
const DOOR = "M19.5 44 V35.5 A2.5 2.5 0 0 1 22 33 H26 A2.5 2.5 0 0 1 28.5 35.5 V44 Z";
export default {
  name: "hospital", label: "Hospital", group: "Buildings", story: "The cross beats like a heart", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(BODY, C, 1.4)}
  <circle ${PLATE} fill="${C.light}"/>
  <g data-part="cross"><path d="${CROSS}" fill="${C.cross}" stroke="${C.cross}" stroke-width="1" stroke-linejoin="round"/></g>
  ${WINS.map((x) => win(x, ` fill="${C.light}"`)).join("")}
  <path d="${DOOR}" fill="${C.light}"/>
  <path class="dt" d="M24 33 V44" stroke="${C.shade}" stroke-width="1.6"/>
  ${gloss(16.5, 9, 4)}
</svg>`,
  glyph: `
  <path d="${BODY}"/><circle class="ko" ${PLATE}/>
  <g data-part="cross"><path d="${CROSS}"/></g>
  ${WINS.map((x) => win(x, ' class="ko"')).join("")}
  <path class="ko" d="${DOOR}"/>`,
  line: `
  <path class="s" d="${BODY}"/><circle class="s lt" ${PLATE}/>
  <g data-part="cross"><path class="s" d="${CROSS}"/></g>
  ${WINS.map((x) => win(x, ' class="s lt"')).join("")}
  <path class="s lt" d="${DOOR}"/>`,
  parts: { cross: null },
  motion: [{ verb: "pop", part: "cross", scale: 1.35, beats: 2, gap: 120, sfx: "heartbeat" }],
  pen: { 0: [39.8, 7.4], 3: "M9.75 25.3 L9.75 32.7", 4: "M38.25 25.3 L38.25 32.7" },
};
