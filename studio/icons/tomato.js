import { solid } from "./kit.js";
const C = { base: "#FF4B3E", shade: "#D42E22", light: "#FFD3CE", leaf: "#3DBE6E", leafShade: "#2A9557" };
// A round tomato, a little dip at the top under a green star of sepals. Pressed, it squishes and springs back.
const BODY = "M24 12 C35 9 43 16 43 26.5 C43 36.5 34.5 43.5 24 43.5 C13.5 43.5 5 36.5 5 26.5 C5 16 13 9 24 12 Z";
const STAR = "M24 9.5 L28 8 L27.2 11.6 L32.5 12.8 L27.8 14.6 L29 18.5 L24 15.6 L19 18.5 L20.2 14.6 L15.5 12.8 L20.8 11.6 L20 8 Z";
export default {
  name: "tomato", label: "Tomato", group: "Fruits & vegetables", story: "Tomato squishes and bounces back", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="tomato"><g data-part="squish">${solid(BODY, C, 1.6)}
    <path class="hl" d="M10.5 28 C10 22 13 17.5 17.5 16" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2.2" stroke-linecap="round"/>
    <rect x="22.8" y="4.5" width="2.4" height="7" rx="1.2" fill="${C.leafShade}"/>
    <path d="${STAR}" fill="${C.leaf}" stroke="${C.leaf}" stroke-width="1.6" stroke-linejoin="round"/></g></g>
</svg>`,
  glyph: `
  <g data-part="tomato"><g data-part="squish"><path d="${BODY}"/>
    <path class="ko dt" d="M10 28.2 C9.4 21.6 12.6 16.6 17.4 14.9 L18 17 C14 18.5 11.6 22.4 12.2 28 Z"/>
    <rect x="22.6" y="4.5" width="2.8" height="7" rx="1.4"/><path class="gap" d="${STAR}"/><path d="${STAR}"/></g></g>`,
  line: `
  <g data-part="tomato"><g data-part="squish"><path class="s" d="${BODY}"/><path d="M11 27.5 C10.8 23 13 19 16.5 17.5"/>
    <path d="M24 5.5 V10"/><path class="s lt" d="${STAR}"/></g></g>`,
  parts: { tomato: null, squish: "tomato" },
  motion: [{ verb: "press", sfx: "squeak", part: "tomato", depth: 2, squash: "squish" }],
  pen: { 0: [16.4, 7.4] },
};
