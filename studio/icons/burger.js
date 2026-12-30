import { solid, gloss } from "./kit.js";
const C = { base: "#F5A63A", shade: "#CC7A16", light: "#FFE7BC" };
const P = { base: "#9C5530", shade: "#76391C" }; // patty
const LETTUCE = "#7CC653", SEED = "#FFF1D6";
// Scalloped band: straight top, round bumps along the bottom (lettuce leaf edge).
const wavy = (x0, x1, yTop, yb, n, amp) => {
  const w = (x1 - x0) / n;
  let d = `M${x0} ${yTop} H${x1} V${yb}`;
  for (let i = 0; i < n; i++) { const xa = x1 - i * w; d += ` Q${+(xa - w / 2).toFixed(2)} ${yb + 2 * amp} ${+(xa - w).toFixed(2)} ${yb}`; }
  return d + " Z";
};
const TOP = "M6 21 C6 11.5 13.5 6 24 6 C34.5 6 42 11.5 42 21 A2 2 0 0 1 40 23 H8 A2 2 0 0 1 6 21 Z";
const LEAF = wavy(5, 43, 23, 25.5, 6, 1.6);
const PATTY = "M9.5 26 H38.5 A3.5 3.5 0 0 1 42 29.5 A3.5 3.5 0 0 1 38.5 33 H9.5 A3.5 3.5 0 0 1 6 29.5 A3.5 3.5 0 0 1 9.5 26 Z";
const BOTTOM = "M6 35 H42 V37 A5 5 0 0 1 37 42 H11 A5 5 0 0 1 6 37 Z";
// Line layer: the patty reaches down to the bottom bun, so their edges share one line.
const PATTY_L = "M8 25.5 H40 A2 2 0 0 1 42 27.5 V35 H6 V27.5 A2 2 0 0 1 8 25.5 Z";
const SEEDS = [[17, 12], [24, 10], [31, 12]];
export default {
  name: "burger", label: "Burger", group: "Food", story: "Top bun lifts, the patty sizzles", color: C.base, accent: "#6cc24a",
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(BOTTOM, C, 1.4)}
  ${solid(PATTY, P, 1.2)}
  <path d="${LEAF}" fill="${LETTUCE}"/>
  <g data-part="bun">${solid(TOP, C, 1.2)}
    ${SEEDS.map(([x, y]) => `<ellipse class="dt" cx="${x}" cy="${y}" rx="1.6" ry="1" fill="${SEED}"/>`).join("")}
    ${gloss(11, 15, 6)}</g>
</svg>`,
  glyph: `
  <path d="${BOTTOM}"/>
  <path class="gap" d="${PATTY}"/><path d="${PATTY}"/>
  <path class="gap" d="${LEAF}"/><path d="${LEAF}"/>
  <g data-part="bun"><path class="gap" d="${TOP}"/><path d="${TOP}"/>
    ${SEEDS.map(([x, y]) => `<ellipse class="ko dt" cx="${x}" cy="${y}" rx="1.6" ry="1"/>`).join("")}</g>`,
  line: `
  <path class="s" d="${PATTY_L}"/>
  <path class="s" d="${BOTTOM}"/>
  <path class="s ac" d="${LEAF}"/>
  <g data-part="bun"><path class="s" d="${TOP}"/>
    ${SEEDS.map(([x, y]) => `<circle class="dot dt" cx="${x}" cy="${y}" r="1"/>`).join("")}</g>`,
  parts: { bun: null },
  motion: [{ verb: "open", sfx: "sizzle", part: "bun", hinge: [41, 23], angle: -14, lift: [0, -3], hold: 520, material: "soft" }],
  pen: { 1: "M40.7 38.39 L7.3 38.39", 3: [37.4, 6.6] },
};
