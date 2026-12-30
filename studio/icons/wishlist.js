import { solid, gloss } from "./kit.js";
const C = { base: "#F43F5E", shade: "#C81E40", light: "#FFE1E7" };
const P = { base: "#FBF8F2", shade: "#D9D1C3", ink: "#C9BFAF" };
// A saved-items list: a short paper list with a big heart pinned on its corner.
const PAGE = "M11 5 H29 A3 3 0 0 1 32 8 V34 A3 3 0 0 1 29 37 H11 A3 3 0 0 1 8 34 V8 A3 3 0 0 1 11 5 Z";
const HEART = "M31 42.5 C27 39.5 20 34.8 20 28.4 A5.8 5.8 0 0 1 31 25.2 A5.8 5.8 0 0 1 42 28.4 C42 34.8 35 39.5 31 42.5 Z";
export default {
  name: "wishlist", label: "Wishlist", group: "Shopping", story: "Heart beats twice on the list", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(PAGE, P, 1.4)}
  <rect x="12" y="11" width="15" height="2.6" rx="1.3" fill="${C.light}"/>
  <rect x="12" y="17" width="11" height="2.6" rx="1.3" fill="${C.light}"/>
  <rect class="dt" x="12" y="23" width="6" height="2.2" rx="1.1" fill="${P.ink}"/>
  <g data-part="heart">${solid(HEART, C, 1.4)}
    <path class="hl" d="M24.5 28 A3 3 0 0 1 27 25.6" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="2" stroke-linecap="round"/></g>
</svg>`,
  glyph: `
  <path d="${PAGE}"/>
  <rect class="ko" x="12" y="11" width="15" height="2.8" rx="1.4"/><rect class="ko" x="12" y="17" width="11" height="2.8" rx="1.4"/>
  <g data-part="heart"><path class="gap" d="${HEART}"/><path d="${HEART}"/></g>`,
  line: `
  <path class="s lt" d="${PAGE}"/>
  <path d="M13 12.5 H26 M13 18.5 H21"/>
  <g data-part="heart"><path class="s" d="${HEART}"/></g>`,
  parts: { heart: null },
  motion: [{ verb: "pop", sfx: "sparkle", part: "heart", scale: 1.22, beats: 2, gap: 120 }],
  pen: { 0: [23, 7.3], 2: [46.4, 6.2] },
};
