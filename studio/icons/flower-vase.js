import { solid, gloss } from "./kit.js";
const C = { base: "#2EC4B6", shade: "#1E978C", light: "#C9F4EF", petal: "#FF7AA8", petalShade: "#E0548A", eye: "#FFD23F", stem: "#3FB25A" };
const VASE = "M19.5 28 H28.5 V29.5 C28.5 31 35.5 32.5 35.5 37.5 C35.5 41.5 33.5 44 29.5 44 H18.5 C14.5 44 12.5 41.5 12.5 37.5 C12.5 32.5 19.5 31 19.5 29.5 Z";
const RIM = `<rect x="17.5" y="25.8" width="13" height="4" rx="2"/>`;
// Five round petals around the middle, traced as one scalloped outline (one line per edge).
const FX = 24, FY = 12.6, D = 4.7, R = 3.7, N = 5;
const f = (v) => +v.toFixed(2);
const pt = (r, a) => [f(FX + r * Math.cos(a)), f(FY + r * Math.sin(a))];
const valley = (() => { const h = D * Math.sin(Math.PI / N); return D * Math.cos(Math.PI / N) + Math.sqrt(R * R - h * h); })();
const PETALS = Array.from({ length: N }, (_, k) => {
  const a0 = -Math.PI / 2 + ((k - 0.5) * 2 * Math.PI) / N, a1 = a0 + (2 * Math.PI) / N;
  const [x0, y0] = pt(valley, a0), [x1, y1] = pt(valley, a1);
  return `${k ? "" : `M${x0} ${y0} `}A${R} ${R} 0 0 1 ${x1} ${y1}`;
}).join(" ") + " Z";
const disc = (cx, cy, r) => `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
const LEAF = "M24 25 Q26.5 19.6 32 19.8 Q30 25.6 24 25 Z";
const cls = (m, c) => m.replace(/<rect /g, `<rect class="${c}" `);
export default {
  name: "flower-vase", label: "Flower vase", group: "Spa & wellness", story: "Flower sways, its head bobs behind", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="flower">
    <path d="M24 27 V20" fill="none" stroke="${C.stem}" stroke-width="2.2" stroke-linecap="round"/>
    <path class="dt" d="${LEAF}" fill="${C.stem}"/>
    <g data-part="head"><path d="${PETALS}" fill="${C.petal}"/><path d="${disc(FX, FY, 3)}" fill="${C.eye}"/>
      <path class="dt" d="${disc(FX - 1, FY - 6, 1)}" fill="#fff" opacity=".5"/></g></g>
  ${solid(VASE, C, 1.6)}
  ${cls(RIM, "x").replace('class="x"', `fill="${C.shade}"`)}
  ${gloss(16, 34.5, 4)}
  <rect class="dt" x="13.5" y="39" width="21" height="1.6" rx=".8" fill="${C.light}" opacity=".6"/>
</svg>`,
  glyph: `
  <g data-part="flower">
    <rect x="22.9" y="20" width="2.2" height="7" rx="1.1"/>
    <path class="dt" d="${LEAF}"/>
    <g data-part="head"><path d="${PETALS}"/><path class="ko" d="${disc(FX, FY, 2.8)}"/></g></g>
  <path class="gap" d="${VASE}"/><path d="${VASE}"/>
  ${cls(RIM, "gap")}${RIM}
  <rect class="ko dt" x="14.5" y="39" width="19" height="1.6" rx=".8"/>`,
  line: `
  <g data-part="flower">
    <path d="M24 26 V21"/>
    <path class="s dt" d="${LEAF}"/>
    <g data-part="head"><path class="s" d="${PETALS}"/><path class="s lt" d="${disc(FX, FY, 2.8)}"/></g></g>
  <path class="s" d="${VASE}"/>
  ${cls(RIM, "s")}
  <path class="dt" d="M15 39.5 H33"/>`,
  parts: { flower: null, head: "flower" },
  motion: [{ verb: "ring", part: "flower", pivot: [24, 27], amp: 10, cycles: 3, tone: "none", sfx: "rustle", lag: { part: "head", pivot: [FX, 21], amp: 14 } }],
  pen: { 1: "M30.93 20.55 L25.18 24.43", 4: [15.2, 5.6], 5: "M29.2 27.8 L18.8 27.8" },
};
