import { solid, gloss } from "./kit.js";
const C = { base: "#20C997", shade: "#12A07A", light: "#D3F9EC" };
const disc = (cx, cy, r) => `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
const HEAD = disc(24, 14.5, 8.5);
// Round shoulders; the head sits 4 units above them on an unseen neck.
const BODY = "M10.5 44 A2.5 2.5 0 0 1 8 41.5 V38.5 A11.5 11.5 0 0 1 19.5 27 H28.5 A11.5 11.5 0 0 1 40 38.5 V41.5 A2.5 2.5 0 0 1 37.5 44 Z";
const COLLAR = "M19.5 27 H28.5 L25.2 31.6 A1.5 1.5 0 0 1 22.8 31.6 Z";
export default {
  name: "user", label: "User", group: "Interface", story: "Head tilts side to side: hello!", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(BODY, C, 1.6)}
  <path d="${COLLAR}" fill="${C.light}"/>
  ${gloss(13, 33, 5)}
  <g data-part="head">${solid(HEAD, C, 1.6)}
    <path class="hl" d="M18.5 11.5 A6 6 0 0 1 22 8.4" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="1.8" stroke-linecap="round"/></g>
</svg>`,
  glyph: `
  <path d="${BODY}"/><path class="ko" d="${COLLAR}"/>
  <g data-part="head"><path d="${HEAD}"/></g>`,
  line: `
  <path class="s" d="${BODY}"/><path d="M20 27.5 L24 32 L28 27.5"/>
  <g data-part="head"><path class="s" d="${HEAD}"/></g>`,
  parts: { head: null },
  motion: [{ verb: "ring", part: "head", pivot: [24, 25], style: "swing", amp: 13, cycles: 2, tone: "none", sfx: "greet" }],
  pen: { 0: [41, 6.3], 2: [28.4, 6.2] },
};
