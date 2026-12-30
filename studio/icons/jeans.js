import { solid } from "./kit.js";
const C = { base: "#4C7BEA", shade: "#2F56B8", light: "#DDE8FF", stitch: "#FFC257" };
// Straight jeans, front view. The hem below y 36 is its own piece: it folds up and shows the pale inside of the denim.
const LEGS = "M15 5 H33 A1.8 1.8 0 0 1 34.8 6.6 L39 37 H26.8 L24 19.5 L21.2 37 H9 L13.2 6.6 A1.8 1.8 0 0 1 15 5 Z";
const HEM_L = "M9 36 H21.4 L20.9 41.4 A1.8 1.8 0 0 1 19.1 43 H9.8 A1.8 1.8 0 0 1 8 41 Z";
const HEM_R = "M39 36 H26.6 L27.1 41.4 A1.8 1.8 0 0 0 28.9 43 H38.2 A1.8 1.8 0 0 0 40 41 Z";
// Drawn at the hem's place; the fold mirrors it up over the leg.
const CUFF_L = "M8.4 36 H21.9 V41 A2 2 0 0 1 19.9 43 H10.8 A2 2 0 0 1 8.8 41 Z";
const CUFF_R = "M39.6 36 H26.1 V41 A2 2 0 0 0 28.1 43 H37.2 A2 2 0 0 0 39.2 41 Z";
export default {
  name: "jeans", label: "Jeans", group: "Clothing", story: "Hems roll up into cuffs, roll down", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path d="${LEGS}" fill="${C.base}"/>
  <path d="M15 5 H33 A1.8 1.8 0 0 1 34.8 6.6 L35.4 10.8 H12.6 L13.2 6.6 A1.8 1.8 0 0 1 15 5 Z" fill="${C.shade}"/>
  <circle cx="24" cy="8" r="1.7" fill="${C.stitch}"/>
  <path class="dt" d="M24 11 V19 M13 16.5 C16.5 16.5 18.6 14.5 18.8 11 M35 16.5 C31.5 16.5 29.4 14.5 29.2 11" fill="none" stroke="${C.shade}" stroke-width="1.6" stroke-linecap="round"/>
  <path class="dt" d="M16.2 20 L14.2 35 M31.8 20 L33.8 35" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="2.2" stroke-linecap="round"/>
  <g data-part="hemL">${solid(HEM_L, C, 1.2)}<rect class="dt" x="9.6" y="38.4" width="10.8" height="1.4" rx=".7" fill="${C.stitch}"/></g>
  <g data-part="hemR">${solid(HEM_R, C, 1.2)}<rect class="dt" x="27.6" y="38.4" width="10.8" height="1.4" rx=".7" fill="${C.stitch}"/></g>
  <g data-part="cuffL" opacity="0"><path d="${CUFF_L}" fill="${C.light}"/></g>
  <g data-part="cuffR" opacity="0"><path d="${CUFF_R}" fill="${C.light}"/></g>
</svg>`,
  glyph: `
  <path d="${LEGS}"/>
  <path class="ko" d="M12.2 10.2 H35.8 V12 H12.2 Z"/><circle class="ko" cx="24" cy="7.6" r="1.3"/>
  <path class="ko dt" d="M23.2 12 H24.8 V18 H23.2 Z"/>
  <g data-part="hemL"><path d="${HEM_L}"/><rect class="ko dt" x="8" y="37.6" width="13.6" height="1.6"/></g>
  <g data-part="hemR"><path d="${HEM_R}"/><rect class="ko dt" x="26.4" y="37.6" width="13.6" height="1.6"/></g>
  <g data-part="cuffL" opacity="0"><path class="gap" d="${CUFF_L}"/><path d="${CUFF_L}"/></g>
  <g data-part="cuffR" opacity="0"><path class="gap" d="${CUFF_R}"/><path d="${CUFF_R}"/></g>`,
  line: `
  <path class="s" d="${LEGS}"/>
  <path d="M12.6 11 H35.4"/><path class="dt" d="M24 11 V19"/>
  <g data-part="hemL"><path class="s" d="${HEM_L}"/></g>
  <g data-part="hemR"><path class="s" d="${HEM_R}"/></g>
  <g data-part="cuffL" opacity="0"><path class="s lt" d="${CUFF_L}"/></g>
  <g data-part="cuffR" opacity="0"><path class="s lt" d="${CUFF_R}"/></g>`,
  parts: { hemL: null, hemR: null, cuffL: null, cuffR: null },
  motion: [
    { verb: "open", part: "hemL", hinge: [15, 36], mode: "fold", fold: -1, back: "cuffL", hold: 520, material: "soft", sfx: "rustle" },
    { verb: "open", part: "hemR", hinge: [33, 36], mode: "fold", fold: -1, back: "cuffR", hold: 520, material: "soft", sfx: "rustle", delay: 160 },
  ],
  pen: { 0: [32.6, 7.4] },
};
