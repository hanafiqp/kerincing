import { solid, gloss } from "./kit.js";
const C = { base: "#5BAE5B", shade: "#3E8A3E", light: "#D2EDD2", sash: "#7CC47C", glass: "#DDF1FF", sky: "#8FCDF3" };
const FRAME = "M11 4 H37 A3 3 0 0 1 40 7 V40 H8 V7 A3 3 0 0 1 11 4 Z";
const SILL = "M6 40 H42 A2 2 0 0 1 44 42 V42.5 A1.5 1.5 0 0 1 42.5 44 H5.5 A1.5 1.5 0 0 1 4 42.5 V42 A2 2 0 0 1 6 40 Z";
// Sash window: the lower sash rides up in front of the upper one.
export default {
  name: "window", label: "Window", group: "Room", story: "Lower sash slides up, air comes in", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(FRAME, C, 1.2)}
  <rect x="11" y="7" width="26" height="30" fill="${C.sky}"/>
  <rect class="dt" x="14" y="30" width="9" height="3" rx="1.5" fill="#fff" opacity=".7"/>
  <rect x="11" y="7" width="26" height="15" fill="${C.sash}"/>
  <rect x="14" y="10" width="20" height="9" rx="1" fill="${C.glass}"/>${gloss(16, 11.5, 6)}
  <g data-part="lowerSash">
    <rect class="sh" x="11" y="23" width="26" height="15" rx="3" fill="${C.shade}"/>
    <rect x="11" y="22" width="26" height="15" rx="3" fill="${C.sash}"/>
    <rect x="14" y="25" width="20" height="9" rx="1" fill="${C.glass}"/>${gloss(16, 26.5, 6)}
    <rect class="dt" x="21.5" y="22.4" width="5" height="1.8" rx=".9" fill="${C.shade}"/></g>
  ${solid(SILL, C, 1)}
</svg>`,
  glyph: `
  <path d="${FRAME}"/><rect class="ko" x="11" y="7" width="26" height="30"/>
  <rect x="11" y="7" width="26" height="15"/><rect class="ko" x="14" y="10" width="20" height="9" rx="1"/>
  <g data-part="lowerSash"><rect x="11" y="22" width="26" height="15" rx="3"/><rect class="ko" x="14" y="25" width="20" height="9" rx="1"/></g>
  <path class="gap" d="${SILL}"/><path d="${SILL}"/>`,
  line: `
  <path class="s" d="M10 2.5 H38 A3.5 3.5 0 0 1 41.5 6 V40 H6.5 V6 A3.5 3.5 0 0 1 10 2.5 Z"/>
  <rect class="s lt" x="15" y="11" width="18" height="7" rx="2"/>
  <g data-part="lowerSash"><rect class="s" x="11" y="22" width="26" height="15" rx="3"/><rect class="s lt" x="15" y="26" width="18" height="7" rx="2"/></g>
  <path class="s" d="${SILL}"/>`,
  parts: { lowerSash: null },
  motion: [{ verb: "slide", part: "lowerSash", by: [0, -12], hold: 600, material: "drawer" }],
  pen: { 0: [35, 7.4], 4: "M42.7 42 L5.3 42" },
};
