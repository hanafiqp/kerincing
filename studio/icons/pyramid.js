import { solid, gloss } from "./kit.js";
const C = { base: "#F2B33D", shade: "#C98A1A", light: "#FFF0CC", sun: "#FF7A45" };
// A desert pyramid seen at a corner: a shaded left face and a sunlit right face, the sun behind it.
const LEFT = "M18.6 9.2 A1.6 1.6 0 0 1 21.4 9.2 L26 42 H5.6 A1.5 1.5 0 0 1 4.3 39.8 Z";
const RIGHT = "M21.4 9.2 L43.7 39.8 A1.5 1.5 0 0 1 42.4 42 H26 Z";
const SUN = "M29 17 A7 7 0 1 0 43 17 A7 7 0 1 0 29 17 Z";
export default {
  name: "pyramid", label: "Pyramid", group: "Maps & places", story: "Sun sets behind the pyramid and rises again", color: C.base, accent: C.sun,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="sun"><path d="${SUN}" fill="${C.sun}"/></g>
  <path class="sh" d="${LEFT} ${RIGHT}" fill="${C.shade}" transform="translate(0 1.4)"/>
  <path d="${LEFT}" fill="${C.base}"/>
  <path d="${RIGHT}" fill="${C.light}"/>
  <path class="dt" d="M12.5 27 H23.5 M9 34.5 H24.5" stroke="${C.shade}" stroke-width="1.4" stroke-linecap="round"/>
  <path class="dt" d="M27.5 27 L32 27 M30 34.5 H37.5" stroke="${C.base}" stroke-width="1.4" stroke-linecap="round"/>
</svg>`,
  glyph: `
  <g data-part="sun"><path d="${SUN}"/></g>
  <path class="gap" d="${LEFT} ${RIGHT}"/>
  <path d="${LEFT}"/><path class="t2" d="${RIGHT}"/>
  <path class="ko" d="M21.4 13 L22 13.8 L25.2 38 H23.5 Z"/>`,
  line: `
  <g data-part="sun"><path class="s ac" d="${SUN}"/></g>
  <path class="s" d="${LEFT}"/>
  <path class="s lt" d="${RIGHT}"/>`,
  parts: { sun: null },
  motion: [{ verb: "slide", part: "sun", by: [-5, 17], hold: 450, material: "whoosh", sfx: "wind" }],
  pen: { 1: [81.2, 6.7], 2: [27.8, 6.5] },
};
