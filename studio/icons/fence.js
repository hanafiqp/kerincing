import { solid } from "./kit.js";
const C = { base: "#F4A259", shade: "#D07F35", light: "#FFE3C2", grass: "#5CC35A", grassShade: "#3E9E40" };
// Two round-topped posts with a two-picket garden gate between them, standing on a strip of lawn.
// The gate hangs on the left post and swings open toward the viewer (fold on x), then creaks shut.
const POST_L = "M4 14 A3.5 3.5 0 0 1 11 14 V41 H4 Z";
const POST_R = "M37 14 A3.5 3.5 0 0 1 44 14 V41 H37 Z";
const PICKET_A = "M14.5 40 V17.5 L18 13 L21.5 17.5 V40 Z";
const PICKET_B = "M26.5 40 V17.5 L30 13 L33.5 17.5 V40 Z";
const RAIL_T = "M14.5 21 H33.5 V25.5 H14.5 Z";
const RAIL_B = "M14.5 31 H33.5 V35.5 H14.5 Z";
const GRASS = "M6.5 38.5 H41.5 A2.5 2.5 0 0 1 44 41 V41.5 A2.5 2.5 0 0 1 41.5 44 H6.5 A2.5 2.5 0 0 1 4 41.5 V41 A2.5 2.5 0 0 1 6.5 38.5 Z";
export default {
  name: "fence", label: "Fence", group: "Garden", story: "Gate swings open, creaks shut", color: C.base, accent: C.grass,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(POST_L, C, 0)}${solid(POST_R, C, 0)}
  <rect class="hl" x="5.5" y="14" width="1.6" height="22" rx=".8" fill="#fff" opacity=".35"/>
  <rect class="hl" x="38.5" y="14" width="1.6" height="22" rx=".8" fill="#fff" opacity=".35"/>
  <g data-part="gate">
    <path d="${RAIL_T}" fill="${C.shade}"/><path d="${RAIL_B}" fill="${C.shade}"/>
    <path d="${PICKET_A}" fill="${C.base}"/><path d="${PICKET_B}" fill="${C.base}"/>
    <rect class="dt" x="14.5" y="22.5" width="2.2" height="1.6" fill="#7a4a1e" opacity=".5"/>
    <rect class="dt" x="14.5" y="32.5" width="2.2" height="1.6" fill="#7a4a1e" opacity=".5"/></g>
  <path d="${GRASS}" fill="${C.grass}"/>
  <path class="dt" d="M10 38.5 L11.5 36 L13 38.5 M24 38.5 L25.5 35.8 L27 38.5 M36 38.5 L37.5 36 L39 38.5" fill="${C.grassShade}"/>
</svg>`,
  glyph: `
  <path d="${POST_L}"/><path d="${POST_R}"/>
  <g data-part="gate"><path d="${RAIL_T}"/><path d="${RAIL_B}"/><path d="${PICKET_A}"/><path d="${PICKET_B}"/></g>
  <path class="gap" d="${GRASS}"/><path class="t2" d="${GRASS}"/>`,
  line: `
  <path class="s" d="${POST_L}"/><path class="s" d="${POST_R}"/>
  <g data-part="gate"><path class="s" d="${RAIL_T}"/><path class="s" d="${RAIL_B}"/>
    <path class="s" d="${PICKET_A}"/><path class="s" d="${PICKET_B}"/></g>
  <path class="s ac" d="${GRASS}"/>`,
  parts: { gate: null },
  motion: [{ verb: "open", sfx: "squeak", part: "gate", hinge: [13, 27], mode: "fold", axis: "x", fold: 0.22, hold: 520, material: "hard" }],
};
