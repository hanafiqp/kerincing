import { solid } from "./kit.js";
const C = { base: "#29B6E8", shade: "#1A8CBA", light: "#CDEFFC", wood: "#B9824F", woodShade: "#8E5D33" };
// Hangs from a ring: a wooden cap, four tubes of different length, and a sail that catches the wind.
const CAP = "M11 8 H37 A3 3 0 0 1 37 14 H11 A3 3 0 0 1 11 8 Z";
const SAIL = "M24 36.5 C27.5 38 28 41.2 24 44 C20 41.2 20.5 38 24 36.5 Z";
const TUBES = [[9, 35], [18, 30], [27, 32], [36, 38]];
const tube = ([x, y2]) => `<line class="dt" x1="${x + 1.5}" y1="14" x2="${x + 1.5}" y2="17" stroke="${C.woodShade}" stroke-width="1.6"/>
    <rect x="${x}" y="17" width="3" height="${y2 - 17}" rx="1.5" fill="${C.base}"/>
    <rect class="hl" x="${x + 0.6}" y="19" width="1" height="${y2 - 22}" rx=".5" fill="#fff" opacity=".45"/>`;
export default {
  name: "wind-chime", label: "Wind chime", group: "Leisure", story: "Sways, tubes swing behind and chime", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <circle cx="24" cy="4.5" r="2" fill="none" stroke="${C.woodShade}" stroke-width="1.8"/>
  <g data-part="chime">
    <line class="dt" x1="24" y1="6.5" x2="24" y2="8" stroke="${C.woodShade}" stroke-width="1.6"/>
    <g data-part="tubes">
      <line class="dt" x1="24" y1="14" x2="24" y2="37" stroke="${C.woodShade}" stroke-width="1.6"/>
      ${TUBES.map(tube).join("")}
      <path d="${SAIL}" fill="${C.wood}"/></g>
    ${solid(CAP, { base: C.wood, shade: C.woodShade }, 1.2)}</g>
</svg>`,
  glyph: `
  <circle cx="24" cy="4.5" r="2.9"/><circle class="ko" cx="24" cy="4.5" r="1.1"/>
  <g data-part="chime">
    <rect class="dt" x="23.2" y="6.5" width="1.6" height="2"/>
    <g data-part="tubes">
      <rect class="dt" x="23.2" y="14" width="1.6" height="23"/>
      ${TUBES.map(([x, y2]) => `<rect class="dt" x="${x + 0.7}" y="14" width="1.6" height="3.5"/><rect x="${x}" y="17" width="3" height="${y2 - 17}" rx="1.5"/>`).join("")}
      <path d="${SAIL}"/></g>
    <path d="${CAP}"/></g>`,
  // Fun is drawn from this layer: three wider tubes tucked under a deeper cap and a bigger sail,
  // so the chime reads blue, not navy (thin tubes and strings were mostly outline).
  line: `
  <path d="M24 4 V8.5"/>
  <g data-part="chime">
    <g data-part="tubes">
      ${[[10, 33], [20.5, 28.5], [31, 37]].map(([x, y2]) => `<rect class="s" x="${x}" y="13" width="7" height="${y2 - 13}" rx="2.5"/>`).join("")}
      <path d="M24 28.5 V32"/><path class="s" d="M24 31.5 C29 33.5 30 38.5 24 43.5 C18 38.5 19 33.5 24 31.5 Z"/></g>
    <rect class="s" x="8" y="8" width="32" height="7" rx="3.5"/></g>`,
  parts: { chime: null, tubes: "chime" },
  motion: [{ verb: "ring", part: "chime", pivot: [24, 4.5], amp: 7, cycles: 3, pitch: 1568, lag: { part: "tubes", pivot: [24, 14], amp: 14 } }],
  pen: { 1: "M13.5 14.3 L13.5 31.7", 2: "M24 14.3 L24 27.2", 3: "M34.5 14.3 L34.5 35.7", 5: "M22.26 35.42 L24 36.6 L22.09 41.33", 6: "M38.7 11.5 L9.3 11.5" },
};
