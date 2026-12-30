import { solid, gloss } from "./kit.js";
const C = { base: "#FF4F4F", shade: "#D12F35", light: "#FFD6D6" };
const LEAF_C = { base: "#5CC25A", shade: "#3E9A3C" }, STEM = "#8A5A2B";
// Apple with its two round shoulders, a short stem, and one leaf.
const APPLE = "M24 14 C20 11 9 10.5 8 22 C7.5 32 14 42 19.5 42 C21.5 42 22.5 41 24 41 C25.5 41 26.5 42 28.5 42 C34 42 40.5 32 40 22 C39 10.5 28 11 24 14 Z";
const STEM_D = "M24 14 C24 11 24.5 8.5 26 6.5";
const LEAF = "M25.5 10 C27 5.5 32 4 36.5 5.5 C34.5 10 30 11.5 25.5 10 Z";
// Four-point glint that flashes on the apple's shoulder.
const star = (x, y, r) => `M${x} ${y - r} Q${x + r * 0.2} ${y - r * 0.2} ${x + r} ${y} Q${x + r * 0.2} ${y + r * 0.2} ${x} ${y + r} Q${x - r * 0.2} ${y + r * 0.2} ${x - r} ${y} Q${x - r * 0.2} ${y - r * 0.2} ${x} ${y - r} Z`;
const GLINT = star(15, 21, 4.2);
export default {
  name: "apple", label: "Apple", group: "Food", story: "Leaf flutters, the apple gleams", color: C.base, accent: "#6cc24a",
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path d="${STEM_D}" fill="none" stroke="${STEM}" stroke-width="2.6" stroke-linecap="round"/>
  <g data-part="leaf">${solid(LEAF, LEAF_C, 1)}</g>
  ${solid(APPLE, C, 1.6)}
  <path class="hl" d="M12.5 27 C12 22 13.5 18.5 16.5 17" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2.2" stroke-linecap="round"/>
  <path class="dt" d="M22 15 C23 16 25 16 26 15" fill="none" stroke="${C.shade}" stroke-width="1.6" stroke-linecap="round"/>
  <path data-part="glint" d="${GLINT}" fill="#fff" opacity="0"/>
</svg>`,
  glyph: `
  <path d="M22.8 14 C22.8 10.8 23.4 8 25 5.8 A1.2 1.2 0 0 1 27 7.2 C25.6 9 25.2 11.2 25.2 14 Z"/>
  <g data-part="leaf"><path d="${LEAF}"/></g>
  <path class="gap" d="${APPLE}"/><path d="${APPLE}"/>
  <path data-part="glint" class="ko" d="${GLINT}" opacity="0"/>`,
  line: `
  <path d="${STEM_D}"/>
  <g data-part="leaf"><path class="s ac" d="${LEAF}"/></g>
  <path class="s" d="${APPLE}"/>
  <path data-part="glint" class="lit" d="${GLINT}" opacity="0"/>`,
  parts: { leaf: null, glint: null },
  motion: [
    { verb: "ring", sfx: "rustle", part: "leaf", pivot: [25.5, 10], style: "swing", amp: 18, cycles: 2, tone: "none" },
    { verb: "light", glow: "glint", hold: 300, tone: "ping", delay: 250 },
  ],
  pen: { 1: "M26.7 9.51 L35.35 6.12", 2: [81.2, 7.2] },
};
