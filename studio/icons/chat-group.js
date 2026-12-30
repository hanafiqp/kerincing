import { solid, gloss } from "./kit.js";
const C = { base: "#F59E0B", shade: "#D17F00", light: "#FFF1D6", accent: "#60A5FA", accentShade: "#3B82E0" };
// Two speech bubbles: one behind (upper left, tail left), one in front (lower right, tail right) with typing dots.
const BACK = "M10 6 H22 A6 6 0 0 1 28 12 V18 A6 6 0 0 1 22 24 H13 L8.6 28.4 A1.2 1.2 0 0 1 6.6 27.5 L7 23.2 A6 6 0 0 1 4 18 V12 A6 6 0 0 1 10 6 Z";
const FRONT = "M23 17 H37 A7 7 0 0 1 44 24 V31 A7 7 0 0 1 41 36.7 L41.4 41.2 A1.2 1.2 0 0 1 39.4 42.1 L35 38 H23 A7 7 0 0 1 16 31 V24 A7 7 0 0 1 23 17 Z";
const DOTS = [24, 30, 36], Y = 27.5;
export default {
  name: "chat-group", label: "Group chat", group: "Communication", story: "Bubbles pop in turn, everyone talks", color: C.base, accent: C.accent,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="back">${solid(BACK, { base: C.accent, shade: C.accentShade }, 1.6)}
    <rect class="dt" x="9" y="11" width="10" height="2.2" rx="1.1" fill="#fff" opacity=".7"/></g>
  <g data-part="front">${solid(FRONT, C, 1.8)}
    ${DOTS.map((x) => `<circle cx="${x}" cy="${Y}" r="2.4" fill="${C.light}"/>`).join("")}
    ${gloss(21, 19.8, 7)}</g>
</svg>`,
  glyph: `
  <g data-part="back"><path d="${BACK}"/></g>
  <g data-part="front"><path class="gap" d="${FRONT}"/><path d="${FRONT}"/>
    ${DOTS.map((x) => `<circle class="ko" cx="${x}" cy="${Y}" r="2.3"/>`).join("")}</g>`,
  line: `
  <g data-part="back"><path class="s ac" d="${BACK}"/></g>
  <g data-part="front"><path class="s" d="${FRONT}"/>
    ${DOTS.map((x) => `<circle class="dot" cx="${x}" cy="${Y}" r="1.2"/>`).join("")}</g>`,
  parts: { back: null, front: null },
  motion: [
    { verb: "pop", part: "back", scale: 1.15, origin: "15% 100%" },
    { verb: "pop", part: "front", scale: 1.15, origin: "85% 100%", delay: 320 },
  ],
  pen: { 0: [4.4, 6.2], 1: [23.6, 6.6] },
};
