import { solid } from "./kit.js";
const C = { base: "#43C26B", shade: "#2C9C50", light: "#D4F5DE" };
const f = (v) => +v.toFixed(2);
// A four-leaf clover: four heart-shaped leaves meeting at the centre, on a curved stem.
// The leaf cluster twirls round once (for luck); the stem stays put.
const CX = 24, CY = 17.5, K = 1.12;
// One heart, tip at the origin, lobes pointing up (local units, scaled by K).
const HEART = [[0, 0], [-3, -2], [-6.6, -4.5], [-6.6, -8.5], [-6.6, -12], [-2.3, -13.6], [0, -10], [2.3, -13.6], [6.6, -12], [6.6, -8.5], [6.6, -4.5], [3, -2], [0, 0]];
const heart = (deg) => {
  const t = (deg * Math.PI) / 180, p = ([x, y]) => `${f(CX + K * (x * Math.cos(t) - y * Math.sin(t)))} ${f(CY + K * (x * Math.sin(t) + y * Math.cos(t)))}`;
  const q = HEART.map(p);
  return `M${q[0]} C${q[1]} ${q[2]} ${q[3]} C${q[4]} ${q[5]} ${q[6]} C${q[7]} ${q[8]} ${q[9]} C${q[10]} ${q[11]} ${q[12]} Z`;
};
const LEAVES = [0, 90, 180, 270].map(heart);
const STEM_D = "M24 28 C24 35 26 39.5 30 43";
const STEM = "M22.9 28 C22.9 35.5 25 40.5 29.2 44.3 L30.8 41.7 C27 38.5 25.1 34.5 25.1 28 Z";
export default {
  name: "clover", label: "Clover", group: "Garden", story: "Lucky clover twirls round", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path d="${STEM_D}" fill="none" stroke="${C.shade}" stroke-width="2.6" stroke-linecap="round"/>
  <g data-part="leaves">${LEAVES.map((d) => solid(d, C, 1)).join("")}
    <circle class="dt" cx="${CX}" cy="${CY}" r="1.6" fill="${C.shade}"/>
    <path class="hl" d="M19.5 7.5 Q17.5 8.5 17.5 10.5" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="1.6" stroke-linecap="round"/></g>
</svg>`,
  glyph: `
  <path d="${STEM}"/>
  <g data-part="leaves">${LEAVES.map((d) => `<path class="gap" d="${d}"/><path d="${d}"/>`).join("")}</g>`,
  line: `
  <path d="${STEM_D}"/>
  <g data-part="leaves">${LEAVES.map((d) => `<path class="s" d="${d}"/>`).join("")}</g>`,
  parts: { leaves: null },
  motion: [{ verb: "spin", sfx: "sparkle", part: "leaves", pivot: [CX, CY], turns: 1, duration: 900 }],
  pen: {},
};
