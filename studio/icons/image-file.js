import { solid, gloss } from "./kit.js";
const C = {base: "#20C997",shade: "#12A07A",light: "#E6FCF5",accent: "#FFC93C",accentShade: "#E0A50F"};
const PAGE = "M14 5 H29 L37 13 V40 A3 3 0 0 1 34 43 H14 A3 3 0 0 1 11 40 V8 A3 3 0 0 1 14 5 Z";
const EAR = "M29 5 V10.5 A2.5 2.5 0 0 0 31.5 13 H37 Z";
const HILLS = "M15 32.5 L20.5 26.5 L25.5 31.5 L28.5 28.5 L33 33 V34.5 A2.5 2.5 0 0 1 30.5 37 H17.5 A2.5 2.5 0 0 1 15 34.5 Z";
export default {
  name: "image-file", label: "Image file", group: "Files & documents", story: "Sun rises over the hills", color: C.base, accent: C.accent,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(PAGE, C, 1.5)}<path d="${EAR}" fill="${C.light}"/>
  <rect x="15" y="17" width="18" height="20" rx="2.5" fill="${C.light}"/>
  <circle data-part="sun" cx="27.5" cy="27.5" r="3.5" fill="${C.accent}"/>
  <path d="${HILLS}" fill="${C.base}"/>
</svg>`,
  glyph: `
  <path d="${PAGE}"/><path class="gap" d="${EAR}"/><path d="${EAR}"/>
  <rect class="ko" x="15" y="17" width="18" height="20" rx="2.5"/>
  <circle data-part="sun" cx="27.5" cy="27.5" r="3.5"/>
  <path class="gap" d="${HILLS}"/><path d="${HILLS}"/>`,
  line: `
  <path class="s" d="${PAGE}"/><path class="s lt" d="${EAR}"/>
  <rect class="s lt" x="15" y="17" width="18" height="20" rx="2.5"/>
  <circle data-part="sun" class="s ac" cx="27.5" cy="27.5" r="3.5"/>
  <path class="s" d="${HILLS}"/>`,
  parts: { sun: null },
  motion: [{ verb: "slide", part: "sun", by: [0, -5], hold: 520, material: "none", sfx: "sparkle" }],
  pen: { 0: [32, 7.4] },
};
