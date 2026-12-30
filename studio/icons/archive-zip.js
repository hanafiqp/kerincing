import { solid, gloss } from "./kit.js";
const C = {base: "#F5A623",shade: "#C98210",light: "#FFF0CC"};
const PAGE = "M14 5 H29 L37 13 V40 A3 3 0 0 1 34 43 H14 A3 3 0 0 1 11 40 V8 A3 3 0 0 1 14 5 Z";
const EAR = "M29 5 V10.5 A2.5 2.5 0 0 0 31.5 13 H37 Z";
const PULL = "M20.5 28 H27.5 A2 2 0 0 1 29.5 30 V36 A5.5 5.5 0 0 1 18.5 36 V30 A2 2 0 0 1 20.5 28 Z";
export default {
  name: "archive-zip", label: "Zip archive", group: "Files & documents", story: "Zip pull runs up and back down", color: C.base,
  body: "leather", size: 0.8,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(PAGE, C, 1.5)}<path d="${EAR}" fill="${C.light}"/>
  <rect x="21" y="5" width="6" height="25" fill="${C.light}"/>
  <path class="dt" d="M21 8 h3 v2 h-3 Z M24 12 h3 v2 h-3 Z M21 16 h3 v2 h-3 Z M24 20 h3 v2 h-3 Z M21 24 h3 v2 h-3 Z" fill="${C.shade}"/>
  <g data-part="pull">${solid(PULL, { base: C.shade, shade: "#A86A08" }, 1.2)}<circle cx="24" cy="36" r="1.8" fill="${C.light}"/></g>
</svg>`,
  glyph: `
  <path d="${PAGE}"/><path class="gap" d="${EAR}"/><path d="${EAR}"/>
  <rect class="ko" x="21" y="5" width="6" height="25"/>
  <path class="dt" d="M21 8 h3 v2 h-3 Z M24 12 h3 v2 h-3 Z M21 16 h3 v2 h-3 Z M24 20 h3 v2 h-3 Z M21 24 h3 v2 h-3 Z"/>
  <g data-part="pull"><path class="gap" d="${PULL}"/><path d="${PULL}"/><circle class="ko" cx="24" cy="36" r="2"/></g>`,
  line: `
  <path class="s" d="${PAGE}"/><path class="s lt" d="${EAR}"/>
  <rect class="s lt" x="21" y="5" width="6" height="25"/><path class="dt" d="M21 10 H24 M27 15 H24 M21 20 H24"/>
  <g data-part="pull"><path class="s" d="${PULL}"/><circle class="dot" cx="24" cy="36" r="1.5"/></g>`,
  parts: { pull: null },
  motion: [{ verb: "slide", part: "pull", by: [0, -14], hold: 360, material: "zip" }],
  pen: { 0: [33.8, 7.4], 2: "M24 6.3 L24 28.7" },
};
