import { solid, gloss } from "./kit.js";
const C = { base: "#7ACC3F", shade: "#4E9A1F", light: "#E9F8DA", glass: "#F2FBEA", straw: "#FF6F9A" };
// A green smoothie in a tall tumbler, thick enough to dome over the rim, with a fat straw.
// The straw stirs round and the thick top burbles.
const GLASS = "M12 16 H36 L33.5 41 A2.5 2.5 0 0 1 31 43.5 H17 A2.5 2.5 0 0 1 14.5 41 Z";
const DOME = "M10.5 17.5 C10.5 13 14.5 11 18 12 C20 8.6 27 8.4 29.5 11.6 C33 10.6 37.5 12.6 37.5 17.5 A1.5 1.5 0 0 1 36 19 H12 A1.5 1.5 0 0 1 10.5 17.5 Z";
const STRAW = `x="24" y="1.5" width="4.6" height="30" rx="1.6" transform="rotate(18 26.3 16.5)"`;
export default {
  name: "smoothie", label: "Smoothie", group: "Drinks", story: "Straw stirs, thick top burbles", color: C.base, accent: C.straw,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="straw"><rect ${STRAW} fill="${C.straw}"/></g>
  ${solid(GLASS, C, 1.6)}
  <rect class="hl" x="16" y="22" width="2" height="14" rx="1" fill="#fff" opacity=".4"/>
  <rect class="dt" x="21" y="28" width="2" height="9" rx="1" fill="${C.light}" opacity=".6"/>
  <g data-part="dome">${solid(DOME, { base: C.base, shade: C.shade }, 1)}
    <path class="dt" d="M16 15.5 C18 14 20.5 14 22 15.5" fill="none" stroke="${C.light}" stroke-width="1.6" stroke-linecap="round"/></g>
</svg>`,
  glyph: `
  <g data-part="straw"><rect ${STRAW}/></g>
  <path d="${GLASS}"/>
  <rect class="ko" x="16.2" y="22" width="2.6" height="14" rx="1.3"/>
  <g data-part="dome"><path class="gap" d="${DOME}"/><path d="${DOME}"/></g>`,
  line: `
  <g data-part="straw"><rect class="s ac" ${STRAW}/></g>
  <path class="s" d="${GLASS}"/>
  <g data-part="dome"><path class="s" d="${DOME}"/></g>`,
  parts: { straw: null, dome: null },
  motion: [
    { verb: "ring", sfx: "bubble", part: "straw", pivot: [24, 30], style: "swing", amp: 9, cycles: 2 },
    { verb: "pop", part: "dome", scale: 1.1, beats: 2, gap: 80, origin: "50% 100%", tone: "none", delay: 60 },
  ],
  pen: { 0: "M26.3 2.8 L26.3 30.2", 1: [31.4, 6.8], 2: "M11.58 16.29 L24.64 13.96 L36.44 16.29" },
};
