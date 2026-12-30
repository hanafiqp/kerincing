import { solid, gloss } from "./kit.js";
const C = {base: "#22B8CF",shade: "#1098AD",light: "#E3FAFC",accent: "#FF922B",accentShade: "#E8590C"};
const PAGE = "M10 4 H25 L32 11 V35 A3 3 0 0 1 29 38 H10 A3 3 0 0 1 7 35 V7 A3 3 0 0 1 10 4 Z";
const EAR = "M25 4 V8.5 A2.5 2.5 0 0 0 27.5 11 H32 Z";
export default {
  name: "file-search", label: "Search files", group: "Files & documents", story: "Magnifier glides over the page, lens glints", color: C.base, accent: C.accent,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(PAGE, C, 1.5)}<path d="${EAR}" fill="${C.light}"/>
  <rect class="dt" x="11" y="12" width="11" height="2.2" rx="1.1" fill="${C.light}" opacity=".75"/>
  <rect class="dt" x="11" y="17" width="15" height="2.2" rx="1.1" fill="${C.light}" opacity=".75"/>
  <g data-part="glass">
    <rect x="35" y="31.5" width="5" height="12" rx="2.5" transform="rotate(-45 37.5 37.5)" fill="${C.accentShade}"/>
    <circle cx="29" cy="29" r="8.5" fill="${C.accent}"/>
    <circle data-part="lens" cx="29" cy="29" r="5.5" fill="${C.light}"/></g>
</svg>`,
  glyph: `
  <path d="${PAGE}"/><path class="gap" d="${EAR}"/><path d="${EAR}"/>
  <rect class="ko dt" x="11" y="12" width="11" height="2.4" rx="1.2"/><rect class="ko dt" x="11" y="17" width="15" height="2.4" rx="1.2"/>
  <g data-part="glass"><rect class="gap" x="35" y="31.5" width="5" height="12" rx="2.5" transform="rotate(-45 37.5 37.5)"/><circle class="gap" cx="29" cy="29" r="8.5"/>
    <rect x="35" y="31.5" width="5" height="12" rx="2.5" transform="rotate(-45 37.5 37.5)"/><circle cx="29" cy="29" r="8.5"/>
    <circle data-part="lens" class="ko" cx="29" cy="29" r="5.5"/></g>`,
  line: `
  <path class="s" d="${PAGE}"/><path class="s lt" d="${EAR}"/><path class="dt" d="M12 13 H21 M12 18 H25"/>
  <g data-part="glass"><rect class="s ac" x="35" y="31.5" width="5" height="12" rx="2.5" transform="rotate(-45 37.5 37.5)"/>
    <circle class="s ac" cx="29" cy="29" r="8.5"/><circle data-part="lens" class="s lt" cx="29" cy="29" r="5.5"/></g>`,
  parts: { glass: null, lens: "glass" },
  motion: [
    { verb: "slide", part: "glass", by: [-7, -8], hold: 420, material: "none" },
    { verb: "pop", part: "lens", scale: 1.25, delay: 300, sfx: "sparkle" },
  ],
  pen: { 0: [1.4, 7.4], 3: "M37.5 32.8 L37.5 42.2" },
};
