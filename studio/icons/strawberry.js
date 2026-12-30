import { solid } from "./kit.js";
const C = { base: "#FF4D5E", shade: "#D6303F", light: "#FFD6DA", leaf: "#3DBE6E", leafShade: "#2A9557" };
// Berry: wide shoulders, round tip at the bottom; a leafy cap with a short stem sits on top.
const BERRY = "M24 44 C16 42 8 32 8.5 22 C9 16 14 13 19 14 Q24 15.5 29 14 C34 13 39 16 39.5 22 C40 32 32 42 24 44 Z";
const CAP = "M24 11 L13.5 13.5 Q16.5 17.5 21 16.2 L19 21.5 Q23.5 20 24 17 Q24.5 20 29 21.5 L27 16.2 Q31.5 17.5 34.5 13.5 Z";
const SEEDS = [[24, 23.5], [16.5, 27], [31.5, 27], [24, 34.5], [19, 20.5], [29, 20.5]];
export default {
  name: "strawberry", label: "Strawberry", group: "Fruits & vegetables", story: "Strawberry plumps up, leaves flutter", color: C.base, accent: "#6cc24a",
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="berry">${solid(BERRY, C, 1.6)}
    ${SEEDS.map(([x, y]) => `<ellipse class="dt" cx="${x}" cy="${y}" rx="1" ry="1.5" fill="${C.light}"/>`).join("")}
    <path class="hl" d="M12.5 24 C12.5 20 14.5 17.5 17.5 17.5" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2" stroke-linecap="round"/>
    <g data-part="cap"><rect x="22.8" y="4" width="2.4" height="9" rx="1.2" fill="${C.leafShade}"/>
      <path d="${CAP}" fill="${C.leaf}" stroke="${C.leaf}" stroke-width="1.6" stroke-linejoin="round"/></g></g>
</svg>`,
  glyph: `
  <g data-part="berry"><path d="${BERRY}"/>
    ${SEEDS.slice(0, 5).map(([x, y]) => `<ellipse class="ko dt" cx="${x}" cy="${y}" rx="1.1" ry="1.6"/>`).join("")}
    <g data-part="cap"><rect x="22.6" y="4" width="2.8" height="9" rx="1.4"/>
      <path class="gap" d="${CAP}"/><path d="${CAP}"/></g></g>`,
  line: `
  <g data-part="berry"><path class="s" d="${BERRY}"/>
    <circle class="dot" cx="24" cy="24"/><circle class="dot" cx="16.5" cy="27.5"/><circle class="dot" cx="31.5" cy="27.5"/><circle class="dot" cx="24" cy="35"/>
    <g data-part="cap"><path d="M24 5 V12"/><path class="s ac" d="${CAP}"/></g></g>`,
  parts: { berry: null, cap: "berry" },
  motion: [
    { verb: "pop", part: "berry", scale: 1.14, origin: "50% 100%", tone: "pop" },
    { verb: "ring", part: "cap", pivot: [24, 15], amp: 14, cycles: 2, tone: "none", delay: 90 },
  ],
  pen: { 0: [66.8, 6.9] },
};
