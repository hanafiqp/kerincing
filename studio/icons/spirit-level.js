import { solid, gloss } from "./kit.js";
const C = { base: "#2EC4B6", shade: "#1A9C90", light: "#D8F6F2" };
const VIAL = { base: "#B5E655", shade: "#8DBF30" };
// Spirit level: a stout bar with one big vial of green liquid and its air bubble between the two centre marks.
// The marks are printed on the glass, so they are drawn over the bubble.
const BODY = "M7 15.5 H41 A3 3 0 0 1 44 18.5 V29.5 A3 3 0 0 1 41 32.5 H7 A3 3 0 0 1 4 29.5 V18.5 A3 3 0 0 1 7 15.5 Z";
const WIN = "M17.75 18.75 H30.25 A5.25 5.25 0 0 1 30.25 29.25 H17.75 A5.25 5.25 0 0 1 17.75 18.75 Z";
const BUBBLE = "M19.7 24 A4.3 2.9 0 1 0 28.3 24 A4.3 2.9 0 1 0 19.7 24 Z";
export default {
  name: "spirit-level", label: "Spirit level", group: "Tools", story: "Level rocks, bubble slides, settles centre", color: C.base, accent: VIAL.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="level">${solid(BODY, C, 1.6)}${gloss(9, 16.6, 30)}
    <path d="${WIN}" fill="${VIAL.base}"/>
    
    <path data-part="bubble" d="${BUBBLE}" fill="#FFFBEA"/><rect x="16.7" y="18.75" width="1.6" height="10.5" fill="#4F7A12"/><rect x="29.7" y="18.75" width="1.6" height="10.5" fill="#4F7A12"/></g>
</svg>`,
  glyph: `
  <g data-part="level"><path d="${BODY}"/><path class="ko" d="${WIN}"/>
    <path data-part="bubble" d="${BUBBLE}"/><rect x="16.7" y="18.75" width="1.6" height="10.5"/><rect x="29.7" y="18.75" width="1.6" height="10.5"/></g>`,
  line: `
  <g data-part="level"><path class="s" d="${BODY}"/><path class="s ac" d="${WIN}"/>
    <path data-part="bubble" class="s lt liq" d="${BUBBLE}"/><path d="M17.5 19 V29 M30.5 19 V29"/></g>`,
  parts: { level: null, bubble: "level" },
  motion: [
    // The level rocks on its bottom centre; the bubble lags the other way (it runs to the high end), then settles.
    { verb: "ring", part: "level", pivot: [24, 32.5], style: "swing", amp: 7, cycles: 2, tone: "none", sfx: "bubble", sfxAt: 120,
      lag: { part: "bubble", pivot: [24, 47], amp: 11 } },
  ],
  pen: { 0: [40.4, 7.4] },
};
