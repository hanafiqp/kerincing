import { solid } from "./kit.js";
const C = { base: "#FF6FA5", shade: "#E0457F", light: "#FFE0EC", eye: "#FFC93C", stem: "#3DBE6E", stemShade: "#2A9557" };
const f = (v) => +v.toFixed(2);
// Six round petals (radius P, centres D from the middle) as one scalloped outline.
const HX = 24, HY = 16, D = 6.2, P = 4.8;
const petals = [0, 1, 2, 3, 4, 5].map((k) => { const t = ((-90 + 60 * k) * Math.PI) / 180; return [HX + D * Math.cos(t), HY + D * Math.sin(t)]; });
const valley = (k) => { const t = ((-60 + 60 * k) * Math.PI) / 180, r = D * Math.cos(Math.PI / 6) + Math.sqrt(P * P - (D / 2) ** 2); return `${f(HX + r * Math.cos(t))} ${f(HY + r * Math.sin(t))}`; };
const HEAD = `M${valley(5)} ${petals.map((_, k) => `A${P} ${P} 0 0 1 ${valley(k)}`).join(" ")} Z`;
const EYE = `M${HX - 4.2} ${HY} A4.2 4.2 0 1 0 ${HX + 4.2} ${HY} A4.2 4.2 0 1 0 ${HX - 4.2} ${HY} Z`;
const LEAVES = "M24 36.5 Q16 38.5 12.5 30 Q21 28.5 24 36.5 Z M24 33.5 Q32 35.5 35.5 27 Q27 25.5 24 33.5 Z";
export default {
  name: "flower", label: "Flower", group: "Weather & nature", story: "Flower sways, its head nods along", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="plant">
    <path d="M24 26 V43.5" fill="none" stroke="${C.stem}" stroke-width="2.6" stroke-linecap="round"/>
    <path d="${LEAVES}" fill="${C.stem}"/>
    <path class="dt" d="M22.5 35.5 L15.5 31.2 M25.5 32.5 L32.5 28.2" fill="none" stroke="${C.stemShade}" stroke-width="1.2" stroke-linecap="round"/>
    <g data-part="head">${solid(HEAD, C, 1.4)}<path d="${EYE}" fill="${C.eye}"/>
      <circle class="dt" cx="22.6" cy="14.6" r="1.1" fill="#fff" opacity=".6"/></g></g>
</svg>`,
  glyph: `
  <g data-part="plant"><rect x="22.8" y="26" width="2.4" height="17.5" rx="1.2"/><path d="${LEAVES}"/>
    <g data-part="head"><path class="gap" d="${HEAD}"/><path d="${HEAD}"/><path class="ko" d="${EYE}"/></g></g>`,
  line: `
  <g data-part="plant"><path d="M24 27 V43.5"/><path class="s" d="${LEAVES}"/>
    <g data-part="head"><path class="s" d="${HEAD}"/><path class="s lt" d="${EYE}"/></g></g>`,
  parts: { plant: null, head: "plant" },
  motion: [{ verb: "ring", sfx: "rustle", part: "plant", pivot: [24, 44], amp: 6, cycles: 3, tone: "none", lag: { part: "head", pivot: [24, 26], amp: 11 } }],
  pen: { 1: "M22.92 35.76 L13.67 30.57 M25.08 32.76 L34.33 27.57", 2: [14.6, 6.2] },
};
