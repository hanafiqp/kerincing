const C = { base: "#F59E3B", shade: "#CC7514", light: "#FFE6C7" };
const M = { base: "#B9C4D2", shade: "#8894A6" };
// Paste: the clip lifts, a sheet drops in under it, the clip snaps down on it.
const BOARD = "M12 8 H36 A4 4 0 0 1 40 12 V40 A4 4 0 0 1 36 44 H12 A4 4 0 0 1 8 40 V12 A4 4 0 0 1 12 8 Z";
const SHEET = "M15.5 12 H32.5 A2.5 2.5 0 0 1 35 14.5 V37.5 A2.5 2.5 0 0 1 32.5 40 H15.5 A2.5 2.5 0 0 1 13 37.5 V14.5 A2.5 2.5 0 0 1 15.5 12 Z";
const CLIP = "M19.5 3.5 H28.5 A3 3 0 0 1 31.5 6.5 V10 A3 3 0 0 1 28.5 13 H19.5 A3 3 0 0 1 16.5 10 V6.5 A3 3 0 0 1 19.5 3.5 Z";
export default {
  name: "clipboard-paste", label: "Paste", group: "Editing & text", story: "Clip lifts, sheet drops in", color: C.base, accent: M.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path class="sh" d="${BOARD}" fill="${C.shade}" transform="translate(0 2)"/><path d="${BOARD}" fill="${C.base}"/>
  <g data-part="sheet"><path d="${SHEET}" fill="#FFFDF6"/>
    <rect x="17" y="20" width="14" height="3" rx="1.5" fill="${C.light}"/>
    <rect class="dt" x="17" y="26.5" width="11" height="2.4" rx="1.2" fill="${C.light}"/>
    <rect class="dt" x="17" y="32" width="13" height="2.4" rx="1.2" fill="${C.light}"/></g>
  <g data-part="clip"><path class="sh" d="${CLIP}" fill="${M.shade}" transform="translate(0 1.4)"/><path d="${CLIP}" fill="${M.base}"/>
    <rect class="dt" x="21" y="7" width="6" height="2.2" rx="1.1" fill="${M.shade}"/></g>
  <rect class="hl" x="10.5" y="40.5" width="6" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
</svg>`,
  glyph: `
  <path d="${BOARD}"/>
  <g data-part="sheet"><path class="ko" d="${SHEET}"/><rect x="17" y="20" width="14" height="3" rx="1.5"/>
    <rect class="dt" x="17" y="26.5" width="11" height="2.4" rx="1.2"/><rect class="dt" x="17" y="32" width="13" height="2.4" rx="1.2"/></g>
  <g data-part="clip"><path class="gap" d="${CLIP}"/><path d="${CLIP}"/><rect class="ko dt" x="21" y="7" width="6" height="2.2" rx="1.1"/></g>`,
  line: `
  <path class="s" d="${BOARD}"/>
  <g data-part="sheet"><path class="s lt" d="${SHEET}"/><path d="M18 21.5 H30"/></g>
  <g data-part="clip"><path class="s ac" d="${CLIP}"/></g>`,
  parts: { sheet: null, clip: null },
  motion: [
    { verb: "open", part: "clip", hinge: [24, 3.5], mode: "fold", axis: "y", fold: 0.4, hold: 420, material: "hard" },
    { verb: "slide", sfx: "rustle", part: "sheet", by: [0, -9], hold: 60, material: "none", delay: 120 },
  ],
  pen: { 0: [32, 7.4] },
};
