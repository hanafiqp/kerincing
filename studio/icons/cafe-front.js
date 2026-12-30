import { solid, gloss } from "./kit.js";
const C = { base: "#C98450", shade: "#9E5F30", light: "#FFEBD9", cup: "#FFF6EC", cupShade: "#E0C6AE", awning: "#E85D4A", awningShade: "#B8402F", steam: "#FFFFFF" };
// Cafe front: a big cup sign on the roof, a rounded awning, a window and a door. Steam rises from the cup.
const FACADE = "M8 19 H40 V44 H8 Z";
const AWNING = "M9.5 18.5 H38.5 A3.5 3.5 0 0 1 42 22 A3.5 3.5 0 0 1 38.5 25.5 H9.5 A3.5 3.5 0 0 1 6 22 A3.5 3.5 0 0 1 9.5 18.5 Z";
const MUG = "M17.5 10 H28.5 V14 A5 5 0 0 1 23.5 19 H22.5 A5 5 0 0 1 17.5 14 Z";
const HANDLE = "M28.5 11 A3.5 3.5 0 0 1 28.5 18 V15.8 A1.3 1.3 0 0 0 28.5 13.2 Z";
const WINDOW = `x="11" y="29" width="14" height="11" rx="2"`;
const DOOR = "M29 44 V31 A2 2 0 0 1 31 29 H35 A2 2 0 0 1 37 31 V44 Z";
const WISPS = "M21 8 Q19.4 6.4 21 4.8 M25.5 8 Q23.9 6.4 25.5 4.8";
export default {
  name: "cafe-front", label: "Cafe", group: "Buildings", story: "Steam curls up from the cup sign", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(FACADE, C, 1.4)}
  <rect ${WINDOW} fill="${C.light}"/>
  <path d="${DOOR}" fill="${C.light}"/>
  ${solid(AWNING, { base: C.awning, shade: C.awningShade }, 1.2)}
  <path class="dt" d="M14 18.5 V25.5 M20 18.5 V25.5 M26 18.5 V25.5 M32 18.5 V25.5" stroke="#fff" stroke-width="1.6" opacity=".55"/>
  <path d="${HANDLE}" fill="${C.cupShade}"/>
  ${solid(MUG, { base: C.cup, shade: C.cupShade }, 1)}
  <rect class="dt" x="20" y="12.5" width="6" height="1.6" rx=".8" fill="${C.base}"/>
  <g data-part="steam" opacity="0"><path data-part="wisps" d="${WISPS}" fill="none" stroke="${C.steam}" stroke-width="2" stroke-linecap="round"/></g>
</svg>`,
  glyph: `
  <path d="${FACADE}"/><rect class="ko" ${WINDOW}/><path class="ko" d="${DOOR}"/>
  <path class="gap" d="${AWNING}"/><path d="${AWNING}"/>
  <path d="${HANDLE}"/><path class="gap" d="${MUG}"/><path d="${MUG}"/>
  <g data-part="steam" opacity="0"><g data-part="wisps"><rect x="19.4" y="4.5" width="2.2" height="4" rx="1.1"/><rect x="24" y="4.5" width="2.2" height="4" rx="1.1"/></g></g>`,
  line: `
  <path class="s" d="${FACADE}"/><rect class="s lt" ${WINDOW}/><path class="s lt" d="${DOOR}"/>
  <path class="s" d="${AWNING}"/>
  <path d="M28.8 12 A2.6 2.6 0 0 1 28.8 17"/><path class="s lt" d="${MUG}"/>
  <g data-part="steam" opacity="0"><path data-part="wisps" d="${WISPS}"/></g>`,
  parts: { steam: null, wisps: "steam" },
  motion: [
    { verb: "light", glow: "steam", hold: 500, tone: "none", sfx: "steam" },
    { verb: "slide", part: "wisps", by: [0, -2.5], hold: 750, material: "none" },
  ],
  pen: { 0: [73.4, 7.4], 3: "M40.7 22 L7.3 22" },
};
