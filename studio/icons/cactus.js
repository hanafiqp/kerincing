import { solid } from "./kit.js";
const C = { base: "#3DBB73", shade: "#2A9157", light: "#D2F4E0", pot: "#E07B4F", potShade: "#B85A33", bloom: "#FF6FA5" };
const BODY = "M19 37 V14 A5 5 0 0 1 29 14 V37 Z";
// Arms are L-shaped tubes; their inner ends tuck behind the body.
const ARM_L = "M20 30 H13.5 A3.5 3.5 0 0 1 10 26.5 V19 A3 3 0 0 1 16 19 V24 H20 Z";
const ARM_R = "M28 27 H34.5 A3.5 3.5 0 0 0 38 23.5 V15 A3 3 0 0 0 32 15 V21 H28 Z";
const RIM = "M12.5 33 H35.5 A2 2 0 0 1 37.5 35 V36 A2 2 0 0 1 35.5 38 H12.5 A2 2 0 0 1 10.5 36 V35 A2 2 0 0 1 12.5 33 Z";
const POT = "M13.5 38 H34.5 L32.6 42.2 A2.4 2.4 0 0 1 30.4 43.8 H17.6 A2.4 2.4 0 0 1 15.4 42.2 Z";
// A three-lobed bloom sitting on the crown.
const BLOOM = "M21 11.2 A2.2 2.2 0 0 1 21.6 6.9 A2.6 2.6 0 0 1 26.4 6.9 A2.2 2.2 0 0 1 27 11.2 Z";
const SPINES = "M22 18 H24 M25.5 24 H27.5 M22 30 H24 M12 22 H14 M34 18 H36";
export default {
  name: "cactus", label: "Cactus", group: "Weather & nature", story: "Cactus wiggles, its flower pops", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="cactus">
    <path d="${ARM_L}" fill="${C.shade}"/><path d="${ARM_R}" fill="${C.shade}"/>
    <path d="${BODY}" fill="${C.base}"/>
    <rect class="hl" x="21" y="13" width="1.8" height="16" rx=".9" fill="#fff" opacity=".35"/>
    <path class="dt" d="${SPINES}" fill="none" stroke="${C.light}" stroke-width="1.2" stroke-linecap="round"/>
    <path data-part="bloom" d="${BLOOM}" fill="${C.bloom}"/></g>
  ${solid(POT, { base: C.pot, shade: C.potShade }, 0)}
  ${solid(RIM, { base: C.pot, shade: C.potShade }, 1.2)}
</svg>`,
  glyph: `
  <g data-part="cactus"><path d="${ARM_L}"/><path d="${ARM_R}"/><path d="${BODY}"/>
    <path data-part="bloom" class="t2" d="${BLOOM}"/></g>
  <path class="gap" d="${POT}"/><path d="${POT}"/><path class="gap" d="${RIM}"/><path d="${RIM}"/>`,
  line: `
  <g data-part="cactus"><path class="s" d="${ARM_L}"/><path class="s" d="${ARM_R}"/><path class="s" d="${BODY}"/>
    <path data-part="bloom" class="s lt" d="${BLOOM}"/></g>
  <path class="s lt" d="${POT}"/><path class="s lt" d="${RIM}"/>`,
  parts: { cactus: null, bloom: "cactus" },
  motion: [
    { verb: "ring", part: "cactus", pivot: [24, 37], amp: 5, cycles: 2, tone: "none" },
    { verb: "pop", part: "bloom", scale: 1.45, origin: "50% 100%", tone: "pop", delay: 140 },
  ],
  pen: { 0: "M18.82 27 L13 27 L13 17.3", 1: "M29.18 24 L35 24 L35 13.3", 2: [15.8, 5.6], 4: "M14.8 40.9 L33.2 40.9", 5: "M11.8 35.5 L36.2 35.5" },
};
