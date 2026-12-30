import { solid, waves } from "./kit.js";
const C = { base: "#FFB21E", shade: "#D9870A", wood: "#8B5A3C", woodShade: "#6A4228", clapper: "#9C5E07" };
const BODY = "M24 12 C17.5 12 14.5 17 14.5 24 V29.5 C14.5 32 12.5 33 11 34 H37 C35.5 33 33.5 32 33.5 29.5 V24 C33.5 17 30.5 12 24 12 Z";
export default {
  name: "handbell", label: "Hand bell", group: "Front desk", story: "Swings, clapper lags, rings", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${waves(C.shade, 4)}
  <g data-part="bell">
    <rect x="21.5" y="3.5" width="5" height="9.5" rx="2.5" fill="${C.wood}"/><rect class="sh" x="21.5" y="10.5" width="5" height="2.5" fill="${C.woodShade}"/>
    <g data-part="clapper"><path d="M24 28 V36" stroke="${C.clapper}" stroke-width="2" stroke-linecap="round"/><circle cx="24" cy="37.5" r="3" fill="${C.clapper}"/></g>
    ${solid(BODY, C, 1.5)}
    <rect class="sh" x="9" y="33" width="30" height="4.5" rx="2.25" fill="${C.shade}"/>
    <path class="hl" d="M18.5 25 C18.5 20 20 17.5 22 16.4" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="2.4" stroke-linecap="round"/></g>
</svg>`,
  glyph: `
  <g data-part="waveL" opacity="0">
    <path d="M8.27 20.05 A10.2 10.2 0 0 0 4.3 28.55 A1.2 1.2 0 0 0 6.7 28.45 A7.8 7.8 0 0 1 9.73 21.95 A1.2 1.2 0 0 0 8.27 20.05 Z"/>
    <path d="M4.62 15.19 A15.2 15.2 0 0 0 0.6 25.5 A1.2 1.2 0 0 0 3 25.5 A12.8 12.8 0 0 1 6.38 16.81 A1.2 1.2 0 0 0 4.62 15.19 Z"/></g>
  <g data-part="waveR" opacity="0">
    <path d="M39.73 20.05 A10.2 10.2 0 0 1 43.7 28.55 A1.2 1.2 0 0 1 41.3 28.45 A7.8 7.8 0 0 0 38.27 21.95 A1.2 1.2 0 0 1 39.73 20.05 Z"/>
    <path d="M43.38 15.19 A15.2 15.2 0 0 1 47.4 25.5 A1.2 1.2 0 0 1 45 25.5 A12.8 12.8 0 0 0 41.62 16.81 A1.2 1.2 0 0 1 43.38 15.19 Z"/></g>
  <g data-part="bell">
    <rect x="21.5" y="3.5" width="5" height="10" rx="2.5"/>
    <g data-part="clapper"><rect x="23" y="28" width="2" height="9"/><circle cx="24" cy="39" r="3"/></g>
    <path class="gap" d="${BODY}"/><rect class="gap" x="9" y="32" width="30" height="4.5" rx="2.25"/>
    <path d="${BODY}"/><rect x="9" y="32" width="30" height="4.5" rx="2.25"/>
    <path class="ko dt" d="M17.6 25 C17.6 20 19.2 17 21.6 15.5 A1.2 1.2 0 0 1 22.6 17.4 C21 18.4 20 20.6 20 25 A1.2 1.2 0 0 1 17.6 25 Z"/></g>`,
  line: `
  <g data-part="waveL" opacity="0"><path d="M9 21 A9 9 0 0 0 5.5 28.5"/><path d="M5.5 16 A14 14 0 0 0 1.8 25.5"/></g>
  <g data-part="waveR" opacity="0"><path d="M39 21 A9 9 0 0 1 42.5 28.5"/><path d="M42.5 16 A14 14 0 0 1 46.2 25.5"/></g>
  <g data-part="bell">
    <rect class="s" x="21.5" y="3.5" width="5" height="9.5" rx="2.5"/>
    <g data-part="clapper"><path d="M24 28 V36"/><circle class="s" cx="24" cy="38.6" r="2.8"/></g>
    <path class="s" d="${BODY}"/><rect class="s" x="9" y="32.5" width="30" height="4.5" rx="2.25"/>
    <path d="M18.5 25 C18.5 20 20 17.5 22 16.4"/></g>`,
  parts: { waveL: null, waveR: null, bell: null, clapper: "bell" },
  motion: [{ verb: "ring", part: "bell", pivot: [24, 5], amp: 16, cycles: 3, lag: { part: "clapper", pivot: [24, 28], amp: 20 }, waves: ["waveL", "waveR"], pitch: 1175 }],
  pen: { 7: [67.4, 6.2], 8: "M37.7 34.75 L10.3 34.75" },
};
