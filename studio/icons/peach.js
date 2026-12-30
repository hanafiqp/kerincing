import { solid } from "./kit.js";
const C = { base: "#FF9466", shade: "#E06D3E", light: "#FFE1D2", leaf: "#3DBE6E", leafShade: "#2A9557" };
// A round peach with a soft cleft down one side, a short stem and one leaf. It plumps up while the leaf flutters.
const BODY = "M24 13 C28 9 37 9.5 41 17 C45 26 40 38 31 42 C27.5 43.6 26 44 24 44 C22 44 20.5 43.6 17 42 C8 38 3 26 7 17 C11 9.5 20 9 24 13 Z";
const CLEFT = "M24 14.5 C20.5 22 20.5 33 23.5 42.5";
const LEAF = "M25.5 9.5 Q31 3 39.5 5.5 Q34.5 12.5 25.5 9.5 Z";
export default {
  name: "peach", label: "Peach", group: "Fruits & vegetables", story: "Peach plumps up, its leaf flutters", color: C.base, accent: "#6cc24a",
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="peach">${solid(BODY, C, 1.6)}
    <path d="${CLEFT}" fill="none" stroke="${C.shade}" stroke-width="1.8" stroke-linecap="round"/>
    <path class="hl" d="M10 25 C10 20 12.5 16 16.5 15" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M24 13 L25.5 8" fill="none" stroke="${C.leafShade}" stroke-width="2.4" stroke-linecap="round"/>
    <g data-part="leaf"><path d="${LEAF}" fill="${C.leaf}"/>
      <path class="dt" d="M27.5 9 Q32 7.5 36.5 6.5" fill="none" stroke="${C.leafShade}" stroke-width="1.2" stroke-linecap="round"/></g></g>
</svg>`,
  glyph: `
  <g data-part="peach"><path d="${BODY}"/>
    <path class="ko" d="M23 14.1 C19.4 21.8 19.4 33.2 22.6 42.8 L24.4 42.2 C21.6 32.8 21.6 22.2 25 14.9 Z"/>
    <path d="M22.9 13 L24.5 7.3 L26.5 7.8 L25.1 13.4 Z"/>
    <g data-part="leaf"><path class="gap" d="${LEAF}"/><path d="${LEAF}"/></g></g>`,
  line: `
  <g data-part="peach"><path class="s" d="${BODY}"/><path d="${CLEFT}"/><path d="M24 12.5 L25.3 8.5"/>
    <g data-part="leaf"><path class="s ac" d="${LEAF}"/></g></g>`,
  parts: { peach: null, leaf: "peach" },
  motion: [
    { verb: "pop", part: "peach", scale: 1.12, origin: "50% 100%", tone: "pop" },
    { verb: "ring", sfx: "rustle", part: "leaf", pivot: [25.5, 9.5], amp: 16, cycles: 2, tone: "none", delay: 80 },
  ],
  pen: { 0: [15.8, 7.4], 3: "M38.3 6.03 L26.75 9.13" },
};
