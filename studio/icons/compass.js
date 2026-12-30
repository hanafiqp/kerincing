import { solid } from "./kit.js";
const C = { base: "#E2A21B", shade: "#B37A0D", light: "#FFF3D1", north: "#E5484D", south: "#8A94A6" };
const CASE = "M24 7 A18 18 0 1 1 24 43 A18 18 0 1 1 24 7 Z";
const tick = (x, y, w, h) => `<rect class="dt" x="${x}" y="${y}" width="${w}" height="${h}" rx=".8" fill="${C.shade}"/>`;
export default {
  name: "compass", label: "Compass", group: "Travel", story: "Needle spins round, settles north", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <circle cx="24" cy="5.2" r="2.6" fill="none" stroke="${C.shade}" stroke-width="2.4"/>
  ${solid(CASE, C, 1.6)}
  <circle cx="24" cy="25" r="14.5" fill="${C.light}"/>
  ${tick(23.2, 12.5, 1.6, 3)}${tick(23.2, 34.5, 1.6, 3)}${tick(11.5, 24.2, 3, 1.6)}${tick(33.5, 24.2, 3, 1.6)}
  <g data-part="needle">
    <path d="M24 13.5 L27.6 25 H20.4 Z" fill="${C.north}"/>
    <path d="M20.4 25 H27.6 L24 36.5 Z" fill="${C.south}"/>
    <circle class="dt" cx="24" cy="25" r="1.4" fill="${C.light}"/></g>
</svg>`,
  glyph: `
  <circle cx="24" cy="5.2" r="3.8"/><circle class="ko" cx="24" cy="5.2" r="1.5"/>
  <path class="gap" d="${CASE}"/><path d="${CASE}"/>
  <circle class="ko" cx="24" cy="25" r="14.5"/>
  <rect class="dt" x="23.2" y="12.5" width="1.6" height="2.5"/><rect class="dt" x="23.2" y="35" width="1.6" height="2.5"/><rect class="dt" x="11.5" y="24.2" width="2.5" height="1.6"/><rect class="dt" x="34" y="24.2" width="2.5" height="1.6"/>
  <g data-part="needle"><path d="M24 13.5 L27.6 25 H20.4 Z"/><path class="t2" d="M20.4 25 H27.6 L24 36.5 Z"/><path class="ko" d="M24 28 L25.4 31.5 L24 34 L22.6 31.5 Z"/><circle class="ko" cx="24" cy="25" r="1.3"/></g>`,
  line: `
  <circle cx="24" cy="5" r="2.4"/>
  <path class="s" d="${CASE}"/>
  <circle class="s lt" cx="24" cy="25" r="14"/>
  <path class="dt" d="M12.5 25 H14.5 M33.5 25 H35.5"/>
  <g data-part="needle"><path class="s" d="M24 14 L27.4 25 H20.6 Z"/><path class="s lt" d="M20.6 25 H27.4 L24 36 Z"/></g>`,
  parts: { needle: null },
  motion: [{ verb: "spin", part: "needle", pivot: [24, 25], turns: 1, duration: 1100, sound: "whirr" }],
  pen: { 1: [13.4, 7.4], 2: 0 },
};
