import { solid, gloss } from "./kit.js";
const C = {base: "#B197FC",shade: "#8C6FE6",light: "#F3F0FF",accent: "#FFD43B",accentShade: "#E8B100",wood: "#FFE8CC"};
const PAGE = "M9 4 H24 L32 12 V37 A3 3 0 0 1 29 40 H9 A3 3 0 0 1 6 37 V7 A3 3 0 0 1 9 4 Z";
const EAR = "M24 4 V9.5 A2.5 2.5 0 0 0 26.5 12 H32 Z";
const SCRIBBLE = "M10 34 C11.5 29.5 14 29.5 14.5 33.5 S18 37.5 19.5 33.5 S23 30 24 33.5";
export default {
  name: "draft", label: "Draft", group: "Files & documents", story: "Pencil scribbles a rough line", color: C.base, accent: C.accent,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(PAGE, C, 1.5)}<path d="${EAR}" fill="${C.light}"/>
  <rect class="dt" x="10" y="12" width="12" height="2.2" rx="1.1" fill="${C.light}" opacity=".75"/>
  <rect class="dt" x="10" y="18" width="15" height="2.2" rx="1.1" fill="${C.light}" opacity=".75"/>
  <path d="${SCRIBBLE}" fill="none" stroke="${C.light}" stroke-width="2" stroke-linecap="round"/>
  <g data-part="pencil"><g transform="translate(33.5 26.5) rotate(35)">
    <path d="M-3.5 6 L0 13 L3.5 6 Z" fill="${C.wood}"/><path d="M-1.2 10.6 L0 13 L1.2 10.6 Z" fill="#3B3355"/>
    <rect x="-3.5" y="-14" width="7" height="20" fill="${C.accent}"/><rect x="-1" y="-14" width="2" height="20" fill="${C.accentShade}" opacity=".5"/>
    <rect x="-3.5" y="-18.5" width="7" height="5" rx="2" fill="${C.shade}"/></g></g>
</svg>`,
  glyph: `
  <path d="${PAGE}"/><path class="gap" d="${EAR}"/><path d="${EAR}"/>
  <rect class="ko dt" x="10" y="12" width="12" height="2.4" rx="1.2"/><rect class="ko dt" x="10" y="18" width="15" height="2.4" rx="1.2"/>
  <path class="ko" d="M8.8 33.6 C10.6 28.2 14.6 27.7 15.6 32.6 C16.3 35.6 18.2 35.3 18.8 33 C20.1 28.6 24.4 28.2 25.4 33 L22.6 34 C22 31.6 21 32.2 20.6 34.2 C19.4 39 14 39.6 13.3 34.2 C12.9 31.5 11.9 31.6 11.2 34.4 Z"/>
  <g data-part="pencil"><g transform="translate(33.5 26.5) rotate(35)">
    <path class="gap" d="M-3.5 -18.5 H3.5 V6 L0 13 L-3.5 6 Z"/><path d="M-3.5 -16.5 A2 2 0 0 1 -1.5 -18.5 H1.5 A2 2 0 0 1 3.5 -16.5 V6 L0 13 L-3.5 6 Z"/>
    <rect class="ko" x="-3.5" y="-14.6" width="7" height="1.6"/><path class="ko" d="M-3.5 6 L3.5 6 L2.2 8.6 H-2.2 Z"/></g></g>`,
  line: `
  <path class="s" d="${PAGE}"/><path class="s lt" d="${EAR}"/><path class="dt" d="M11 13 H21 M11 19 H24"/>
  <path d="${SCRIBBLE}"/>
  <g data-part="pencil"><g transform="translate(33.5 26.5) rotate(35)">
    <path class="s lt" d="M-3.5 6 L0 13 L3.5 6 Z"/><rect class="s ac" x="-3.5" y="-14" width="7" height="20"/>
    <rect class="s" x="-3.5" y="-18.5" width="7" height="4.5" rx="2"/></g></g>`,
  parts: { pencil: null },
  motion: [{ verb: "ring", part: "pencil", pivot: [42.5, 13.5], style: "rattle", amp: 10, tone: "none", sfx: "rasp" }],
  pen: { 0: [1.4, 7.4] },
};
