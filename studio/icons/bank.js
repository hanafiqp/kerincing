import { solid, gloss } from "./kit.js";
const C = { base: "#16A394", shade: "#0E7A6E", light: "#C9F2EC", coin: "#FFC94D", coinShade: "#D99A1A" };
// Classic bank front: roof with a coin in the gable, three columns, a step.
const ROOF = "M22 4.8 Q24 3.6 26 4.8 L42.6 14 A2 2 0 0 1 43.5 15.7 V17 A2 2 0 0 1 41.5 19 H6.5 A2 2 0 0 1 4.5 17 V15.7 A2 2 0 0 1 5.4 14 Z";
const STEP = "M7 39 H41 A2.5 2.5 0 0 1 43.5 41.5 A2.5 2.5 0 0 1 41 44 H7 A2.5 2.5 0 0 1 4.5 41.5 A2.5 2.5 0 0 1 7 39 Z";
const COLS = [10, 21.5, 33];
const col = (x, extra = "") => `<rect x="${x}" y="22" width="5" height="14" rx="1.8"${extra}/>`;
const disc = (r) => `M${24 - r} 12.5 A${r} ${r} 0 1 0 ${24 + r} 12.5 A${r} ${r} 0 1 0 ${24 - r} 12.5 Z`;
export default {
  name: "bank", label: "Bank", group: "Payments", story: "The coin in the roof flips over", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${COLS.map((x) => col(x, ` fill="${C.shade}"`)).join("")}
  ${COLS.map((x) => `<rect class="dt" x="${x + 1.8}" y="23" width="1.4" height="12" rx=".7" fill="${C.base}"/>`).join("")}
  ${solid(STEP, C, 1.2)}${solid(ROOF, C, 1.4)}${gloss(14, 15.8, 6)}
  <g data-part="coin"><path d="${disc(3.6)}" fill="${C.coin}"/><rect class="dt" x="23.3" y="10.5" width="1.4" height="4" rx=".7" fill="${C.coinShade}"/></g>
  <g data-part="coinBack" opacity="0"><path d="${disc(3.6)}" fill="${C.coinShade}"/><circle class="dt" cx="24" cy="12.5" r="1.4" fill="${C.coin}"/></g>
</svg>`,
  glyph: `
  ${COLS.map((x) => col(x)).join("")}
  <path d="${STEP}"/><path d="${ROOF}"/>
  <g data-part="coin"><path class="ko" d="${disc(3.6)}"/><path d="${disc(2)}"/></g>
  <g data-part="coinBack" opacity="0"><path class="ko" d="${disc(3.6)}"/></g>`,
  // Fun is drawn from this layer: the columns are one colored block with cream gaps, tucked under roof and step.
  line: `
  <rect class="s" x="8.5" y="18" width="31" height="22"/><rect class="s lt" x="15.5" y="19" width="5" height="20"/><rect class="s lt" x="27.5" y="19" width="5" height="20"/>
  <path class="s" d="${STEP}"/><path class="s" d="${ROOF}"/>
  <g data-part="coin"><path class="s lt" d="${disc(3.4)}"/></g>
  <g data-part="coinBack" opacity="0"><path class="s lt" d="${disc(3.4)}"/><circle class="dot" cx="24" cy="12.5" r="1"/></g>`,
  parts: { coin: null, coinBack: null },
  motion: [{ verb: "open", sfx: "coin", part: "coin", hinge: [24, 12.5], mode: "fold", axis: "x", fold: -1, back: "coinBack", hold: 420, material: "hard" }],
  pen: { 0: [39.2, 7.3], 1: "M18 20.3 L18 37.7", 2: "M30 20.3 L30 37.7", 3: "M42.2 41.5 L5.8 41.5", 4: [9.8, 6.5] },
};
