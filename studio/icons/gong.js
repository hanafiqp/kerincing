import { solid, gloss } from "./kit.js";
const C = { base: "#E8A93A", shade: "#B97C17", light: "#FCE7B8", frame: "#D2463C", frameShade: "#A22F27" };
// Javanese gong ageng: a bronze gong with a raised centre boss (pencu), hung by two cords
// from a carved frame (gayor) whose beam curls up at both ends. The boss is struck; the gong booms and sways.
const FRAME = "M5 4 C6 6.5 7.5 7 9 7 H39 C40.5 7 42 6.5 43 4 C44.8 6.5 44.8 12 41.5 12.5 V39 H43 A1.5 1.5 0 0 1 44.5 40.5 V41 A1.5 1.5 0 0 1 43 42.5 H35.5 A1.5 1.5 0 0 1 34 41 V40.5 A1.5 1.5 0 0 1 35.5 39 H38.5 V12.5 H9.5 V39 H12.5 A1.5 1.5 0 0 1 14 40.5 V41 A1.5 1.5 0 0 1 12.5 42.5 H5 A1.5 1.5 0 0 1 3.5 41 V40.5 A1.5 1.5 0 0 1 5 39 H6.5 V12.5 C3.2 12 3.2 6.5 5 4 Z";
const BEAM = "M5 4 C6 6.5 7.5 7 9 7 H39 C40.5 7 42 6.5 43 4 C44.8 6.5 44.8 12 41.5 12.5 H6.5 C3.2 12 3.2 6.5 5 4 Z";
// Line layer: posts and feet as single lines; only the carved beam is a filled shape.
const LEGS_L = "M8 12.5 V42 M40 12.5 V42";
const disc = (cx, cy, r) => `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
const GONG = disc(24, 25.5, 11.5);
const BOSS = disc(24, 25.5, 4.5);
export default {
  name: "gong", label: "Gong", group: "Indonesia", story: "Struck at the boss, the gong booms", color: C.base, accent: C.frame,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(FRAME, { base: C.frame, shade: C.frameShade }, 1.2)}
  <rect class="dt" x="10" y="9.2" width="28" height="1.2" fill="${C.frameShade}" opacity=".6"/>
  <g data-part="hang">
    <rect x="19.2" y="12" width="1.6" height="4" fill="${C.shade}"/><rect x="27.2" y="12" width="1.6" height="4" fill="${C.shade}"/>
    <g data-part="gong">${solid(GONG, C, 1.5)}
      <circle class="dt" cx="24" cy="25.5" r="8" fill="none" stroke="${C.shade}" stroke-width="1.6" opacity=".6"/>
      ${gloss(16.5, 18.5, 4)}</g>
    <g data-part="boss">${solid(BOSS, { base: C.light, shade: C.shade }, 1)}</g></g>
</svg>`,
  glyph: `
  <path d="${FRAME}"/>
  <g data-part="hang"><rect x="19" y="12" width="2" height="4"/><rect x="27" y="12" width="2" height="4"/>
    <g data-part="gong"><path d="${GONG}"/><circle class="ko" cx="24" cy="25.5" r="6.6"/></g>
    <g data-part="boss"><path d="${BOSS}"/></g></g>`,
  line: `
  <path d="${LEGS_L}"/><path class="s ac" d="${BEAM}"/>
  <g data-part="hang"><path d="M20 12.5 V14.5 M28 12.5 V14.5"/>
    <g data-part="gong"><path class="s" d="${GONG}"/></g>
    <g data-part="boss"><path class="s lt" d="${BOSS}"/></g></g>`,
  parts: { hang: null, gong: "hang", boss: "hang" },
  motion: [
    { verb: "press", part: "boss", depth: 1, squash: "gong", material: "stapler", ding: 175 },
    { verb: "ring", part: "hang", pivot: [24, 12.5], amp: 3, cycles: 3, tone: "none", delay: 90 },
  ],
  pen: { 1: [25.4, 6.8], 3: [38.6, 6.2] },
};
