import { solid, gloss } from "./kit.js";
const C = {base: "#E64980",shade: "#C2255C",light: "#FFE3EC",metal: "#C9D1DC",metalShade: "#97A2B2"};
const BODY = "M9 5 H35 L43 13 V40 A3 3 0 0 1 40 43 H9 A3 3 0 0 1 6 40 V8 A3 3 0 0 1 9 5 Z";
export default {
  name: "save-disk", label: "Save", group: "Files & documents", story: "Shutter slides open, disk clicks in, beeps", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="disk">${solid(BODY, C)}
    <rect x="11" y="24" width="26" height="16" rx="2" fill="${C.light}"/>
    <rect class="dt" x="15" y="29" width="18" height="2.2" rx="1.1" fill="${C.shade}" opacity=".35"/>
    <g data-part="shutter"><rect x="14" y="5" width="19" height="12" rx="2" fill="${C.metal}"/>
      <rect x="26" y="7.5" width="4" height="7" rx="1" fill="${C.metalShade}"/></g></g>
</svg>`,
  glyph: `
  <g data-part="disk"><path d="${BODY}"/>
    <rect class="ko" x="11" y="24" width="26" height="16" rx="2"/><rect class="dt" x="15" y="29" width="18" height="2.4" rx="1.2"/>
    <g data-part="shutter"><rect class="ko" x="14" y="5" width="19" height="12" rx="2"/><rect x="26" y="7.5" width="4" height="7" rx="1"/></g></g>`,
  line: `
  <g data-part="disk"><path class="s" d="${BODY}"/>
    <rect class="s lt" x="11" y="24" width="26" height="16" rx="2"/><path class="dt" d="M16 30 H32"/>
    <g data-part="shutter"><rect class="s lt" x="14" y="5" width="19" height="12" rx="2"/><rect class="s" x="25.5" y="8" width="4.5" height="6" rx="1"/></g></g>`,
  parts: { disk: null, shutter: "disk" },
  motion: [
    { verb: "slide", part: "shutter", by: [-5, 0], hold: 300, material: "switch" },
    { verb: "press", part: "disk", depth: 2, delay: 480, sfx: "beep" },
  ],
  pen: { 0: [39.2, 7.4] },
};
