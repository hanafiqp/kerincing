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
  line: `
  <circle cx="24" cy="4.5" r="2"/>
  <g data-part="chime">
    <path d="M24 6.5 V8"/>
    <g data-part="tubes">
      <path class="dt" d="M24 14 V36.5"/>
      ${TUBES.map(([x, y2]) => `<path class="dt" d="M${x + 1.5} 14 V17"/><rect class="s" x="${x - 0.5}" y="17" width="4" height="${y2 - 17}" rx="2"/>`).join("")}
      <path class="s" d="${SAIL}"/></g>
    <path class="s" d="${CAP}"/></g>`,
  parts: { chime: null, tubes: "chime" },
  motion: [{ verb: "ring", part: "chime", pivot: [24, 4.5], amp: 7, cycles: 3, pitch: 1568, lag: { part: "tubes", pivot: [24, 14], amp: 14 } }],
};
