import { solid } from "./kit.js";
const C = { base: "#E2457A", shade: "#B02A5A", light: "#FFE3EC", face: "#FFF6EC", crown: "#F7C23C", crownShade: "#D29A1A", ink: "#3A2A3A" };
// Ondel-ondel, the giant Betawi street puppet (here the woman, with her white mask face).
// A crown of kembang kelapa sprays on top, a calm mask face, a long robe that sways as it walks.
const CROWN = "M17 16 L8 12.5 A3.6 3.6 0 0 1 13 7.8 A4 4 0 0 1 20 4.8 A4.2 4.2 0 0 1 28 4.8 A4 4 0 0 1 35 7.8 A3.6 3.6 0 0 1 40 12.5 L31 16 Z";
const ROBE = "M18 24.5 H30 C34 24.5 36.5 26.5 37 29.5 L39.5 42 A2 2 0 0 1 37.5 44 H10.5 A2 2 0 0 1 8.5 42 L11 29.5 C11.5 26.5 14 24.5 18 24.5 Z";
const COLLAR = "M17.5 25 H30.5 C29.5 29.5 18.5 29.5 17.5 25 Z";
export default {
  name: "ondel-ondel", label: "Ondel-ondel", group: "Indonesia", story: "The big puppet sways, its crown bobbing", color: C.base, accent: C.crown,
  face: { part: "figure", x: 24, y: 18.6, s: 0.8 },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="figure">
    ${solid(ROBE, C, 1.4)}
    <rect class="dt" x="10" y="38" width="28" height="1.8" fill="${C.shade}"/>
    <path class="dt" d="M16 31 L32 37" stroke="${C.light}" stroke-width="2" stroke-linecap="round" opacity=".7"/>
    <path d="${COLLAR}" fill="${C.crown}"/>
    <g data-part="crown">${solid(CROWN, { base: C.crown, shade: C.crownShade }, 1.2)}
      <path class="dt" d="M14 9.5 L18 14 M24 7.5 V14 M34 9.5 L30 14" stroke="${C.base}" stroke-width="1.6" stroke-linecap="round"/></g>
    <ellipse cx="24" cy="19" rx="6.6" ry="7.6" fill="${C.face}"/>
    <rect class="dt" x="17.4" y="12.4" width="13.2" height="2.2" rx="1.1" fill="${C.base}"/>
    <ellipse cx="21.3" cy="18.6" rx="1" ry="1.2" fill="${C.ink}"/><ellipse cx="26.7" cy="18.6" rx="1" ry="1.2" fill="${C.ink}"/>
    <path d="M22.3 22.7 Q24 23.9 25.7 22.7" fill="none" stroke="${C.shade}" stroke-width="1.6" stroke-linecap="round"/>
    <g class="dt" fill="${C.light}"><circle cx="19.6" cy="21.4" r="1.1"/><circle cx="28.4" cy="21.4" r="1.1"/></g></g>
</svg>`,
  glyph: `
  <g data-part="figure"><path d="${ROBE}"/><path class="ko" d="${COLLAR}"/>
    <g data-part="crown"><path d="${CROWN}"/></g>
    <ellipse class="gap" cx="24" cy="19" rx="6.6" ry="7.6"/><ellipse cx="24" cy="19" rx="6.6" ry="7.6"/>
    <circle class="ko" cx="21.3" cy="18.6" r="1.2"/><circle class="ko" cx="26.7" cy="18.6" r="1.2"/>
    <path class="ko dt" d="M22 22.3 H26 A2 1.4 0 0 1 22 22.3 Z"/></g>`,
  line: `
  <g data-part="figure"><path class="s" d="${ROBE}"/><path class="s lt" d="${COLLAR}"/>
    <g data-part="crown"><path class="s ac" d="${CROWN}"/><path d="M14.5 10 L17.5 13 M24 8 V12 M33.5 10 L30.5 13"/></g>
    <ellipse class="s lt" cx="24" cy="19" rx="6.6" ry="7.6"/>
    <path d="M20.2 18.8 Q21.3 17.6 22.4 18.8 M25.6 18.8 Q26.7 17.6 27.8 18.8"/>
    <path d="M22.6 22.6 Q24 23.6 25.4 22.6"/></g>`,
  parts: { figure: null, crown: "figure" },
  motion: [{ verb: "ring", sfx: "music", part: "figure", pivot: [24, 44], amp: 7, cycles: 2, tone: "none", lag: { part: "crown", pivot: [24, 15], amp: 9 } }],
  pen: { 0: [19.4, 6.5], 1: "M29.2 26.51 L18.8 26.51" },
};
