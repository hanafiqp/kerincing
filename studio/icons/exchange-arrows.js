import { solid, gloss } from "./kit.js";
const C = { base: "#00B4D8", shade: "#0088A8", light: "#CDF4FB", coin: "#FFC94D", coinShade: "#D99A1A" };
// Two curved arrows chase each other round a coin. Band radius 10.5..16.5, head 7..20.
const R1 = 16.5, R2 = 10.5, RM = (R1 + R2) / 2, HO = 20, HI = 7;
const pt = (r, a) => `${(24 + r * Math.cos((a * Math.PI) / 180)).toFixed(2)} ${(24 + r * Math.sin((a * Math.PI) / 180)).toFixed(2)}`;
const arrow = (a0, a1) => `M${pt(R1, a0)} A${R1} ${R1} 0 0 1 ${pt(R1, a1)} L${pt(HO, a1)} L${pt(RM, a1 + 26)} L${pt(HI, a1)} L${pt(R2, a1)} A${R2} ${R2} 0 0 0 ${pt(R2, a0)} A3 3 0 0 1 ${pt(R1, a0)} Z`;
const ARROWS = `${arrow(198, 312)} ${arrow(18, 132)}`;
const disc = (r) => `M${24 - r} 24 A${r} ${r} 0 1 0 ${24 + r} 24 A${r} ${r} 0 1 0 ${24 - r} 24 Z`;
export default {
  name: "exchange-arrows", label: "Currency exchange", group: "Payments", story: "Arrows whirl round the coin", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(disc(6), { base: C.coin, shade: C.coinShade }, 1.2)}
  <rect x="23" y="20.5" width="2" height="7" rx="1" fill="${C.coinShade}"/>
  <path class="dt" d="M20.2 21.5 A4.6 4.6 0 0 1 22 19.8" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="1.4" stroke-linecap="round"/>
  <g data-part="arrows">${solid(ARROWS, C, 1.4)}</g>
</svg>`,
  glyph: `
  <path d="${disc(6)}"/><rect class="ko" x="22.8" y="20.5" width="2.4" height="7" rx="1.2"/>
  <g data-part="arrows"><path d="${ARROWS}"/></g>`,
  line: `
  <path class="s lt" d="${disc(6)}"/><path d="M24 21.8 V26.2"/>
  <g data-part="arrows"><path class="s" d="${ARROWS}"/></g>`,
  parts: { arrows: null },
  motion: [{ verb: "spin", part: "arrows", pivot: [24, 24], turns: 1, duration: 1000, sound: "whoosh" }],
};
