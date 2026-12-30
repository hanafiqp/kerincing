import { solid } from "./kit.js";
const C = { base: "#14B8A6", shade: "#0B8C7E", light: "#CCF5EE", red: "#FF6B6B", redShade: "#D94848", yellow: "#FFC94D", yellowShade: "#D99A1A", handle: "#6B4A35" };
// Round stand with a rim; two folded umbrellas stand in it, hook handles up. The right one gets pulled out.
const RIM = "M12 24 H36 A2 2 0 0 1 38 26 V26 A2 2 0 0 1 36 28 H12 A2 2 0 0 1 10 26 V26 A2 2 0 0 1 12 24 Z";
const BODY = "M12 27 H36 L34.6 41 A3 3 0 0 1 31.6 44 H16.4 A3 3 0 0 1 13.4 41 Z";
const CANOPY_A = "M13 26 C13.5 21 15.5 16 16.8 13.8 A1.6 1.6 0 0 1 18.2 13 H18.4 A1.6 1.6 0 0 1 19.8 13.8 C21.1 16 23.1 21 23.6 26 Z";
const CANOPY_B = "M24.4 26 C24.9 21 26.9 16 28.2 13.8 A1.6 1.6 0 0 1 29.6 13 H29.8 A1.6 1.6 0 0 1 31.2 13.8 C32.5 16 34.5 21 35 26 Z";
// A hook handle as a filled shape: shaft up from the canopy, then a half ring curling to one side.
const hook = (sx, y0, bottom, dir, r = 2.7, w = 2.6) => {
  const h = w / 2, cx = sx + dir * r, R = r + h, ri = r - h;
  const ring = dir < 0
    ? `M${cx + R} ${y0} A${R} ${R} 0 0 0 ${cx - R} ${y0} V${y0 + 1.2} A${h} ${h} 0 0 0 ${cx - ri} ${y0 + 1.2} V${y0} A${ri} ${ri} 0 0 1 ${cx + ri} ${y0} Z`
    : `M${cx - R} ${y0} A${R} ${R} 0 0 1 ${cx + R} ${y0} V${y0 + 1.2} A${h} ${h} 0 0 1 ${cx + ri} ${y0 + 1.2} V${y0} A${ri} ${ri} 0 0 0 ${cx - ri} ${y0} Z`;
  return `M${sx - h} ${y0} H${sx + h} V${bottom} H${sx - h} Z ${ring}`;
};
const HOOK_A = hook(18.3, 9.5, 13.5, -1);
const HOOK_B = hook(29.7, 9, 13.5, 1);
export default {
  name: "umbrella-stand", label: "Umbrella stand", group: "Concierge", story: "An umbrella is pulled up from the stand", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path d="${HOOK_A}" fill="${C.handle}"/><path d="${CANOPY_A}" fill="${C.red}"/>
  <rect class="dt" x="17.4" y="17" width="1.8" height="9" rx=".9" fill="${C.redShade}"/>
  <g data-part="umbrella"><path d="${HOOK_B}" fill="${C.handle}"/><path d="${CANOPY_B}" fill="${C.yellow}"/>
    <rect class="dt" x="28.8" y="17" width="1.8" height="9" rx=".9" fill="${C.yellowShade}"/></g>
  ${solid(BODY, C, 1.5)}
  <rect class="dt" x="13" y="33" width="22" height="2" rx="1" fill="${C.light}" opacity=".7"/>
  <path d="${RIM}" fill="${C.shade}"/>
</svg>`,
  glyph: `
  <path d="${HOOK_A}"/><path d="${CANOPY_A}"/>
  <g data-part="umbrella"><path d="${HOOK_B}"/><path class="gap" d="${CANOPY_B}"/><path d="${CANOPY_B}"/></g>
  <path class="gap" d="${BODY}"/><path d="${BODY}"/>
  <path class="gap" d="${RIM}"/><path d="${RIM}"/>`,
  line: `
  <path d="M18.3 13.5 V9.5 A2.7 2.7 0 0 0 12.9 9.5 V10.5"/><path class="s lt" d="${CANOPY_A}"/>
  <g data-part="umbrella"><path d="M29.7 13.5 V9 A2.7 2.7 0 0 1 35.1 9 V10"/><path class="s lt" d="${CANOPY_B}"/></g>
  <path class="s" d="${BODY}"/>
  <path class="s" d="${RIM}"/>`,
  parts: { umbrella: null },
  motion: [{ verb: "slide", sfx: "rustle", part: "umbrella", by: [0, -5], hold: 420, material: "drawer" }],
  pen: { 4: [30.2, 6.2], 5: "M36.7 26 L11.3 26" },
};
