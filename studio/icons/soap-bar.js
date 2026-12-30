import { solid, gloss } from "./kit.js";
const C = { base: "#FF9966", shade: "#E0703D", light: "#FFE3D2" };
// A plump bar of soap with its domed top face, and bubbles floating above it.
const BAR = "M13 22 H35 A8 8 0 0 1 43 30 A8 8 0 0 1 35 38 H13 A8 8 0 0 1 5 30 A8 8 0 0 1 13 22 Z";
const TOP = "M14.5 24.5 H33.5 A5 5 0 0 1 38.5 29.5 A4 4 0 0 1 34.5 33.5 H13.5 A4 4 0 0 1 9.5 29.5 A5 5 0 0 1 14.5 24.5 Z";
// One bubble always sits on the soap; more pop up and float off as it wiggles.
const BIG = [15, 14, 4];
const BUBBLES = [[25.5, 9.5, 3], [33.5, 15, 2.4], [31, 4, 1.8]];
const disc = (cx, cy, r) => `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
export default {
  name: "soap-bar", label: "Soap bar", group: "Spa & wellness", story: "Soap wiggles, bubbles pop up", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="bubble">${[BIG].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${C.light}" stroke="${C.base}" stroke-width="1.2"/>
    <circle class="dt" cx="${x - r * 0.35}" cy="${y - r * 0.35}" r="${r * 0.25}" fill="#fff"/>`).join("")}</g>
  <g data-part="foam" opacity="0"><g data-part="bubbles">${BUBBLES.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${C.light}" stroke="${C.base}" stroke-width="1.2"/>`).join("")}</g></g>
  <g data-part="soap">${solid(BAR, C, 1.8)}
    <path d="${TOP}" fill="${C.light}"/>
    <rect class="dt" x="17" y="28" width="14" height="1.8" rx=".9" fill="${C.base}" opacity=".45"/>
    ${gloss(14, 26.2, 6)}</g>
</svg>`,
  glyph: `
  <path data-part="bubble" d="${disc(...BIG)} ${disc(BIG[0], BIG[1], BIG[2] - 1.8)}" fill-rule="evenodd"/>
  <g data-part="foam" opacity="0"><g data-part="bubbles">${BUBBLES.map(([x, y, r]) => `<path d="${disc(x, y, r)}"/>`).join("")}</g></g>
  <g data-part="soap"><path d="${BAR}"/><path class="ko" d="${TOP}"/><rect class="dt" x="17" y="28" width="14" height="2" rx="1"/></g>`,
  line: `
  <circle data-part="bubble" class="s lt" cx="${BIG[0]}" cy="${BIG[1]}" r="${BIG[2]}"/>
  <g data-part="foam" opacity="0"><g data-part="bubbles">${BUBBLES.map(([x, y, r]) => `<circle class="s lt" cx="${x}" cy="${y}" r="${r}"/>`).join("")}</g></g>
  <g data-part="soap"><path class="s" d="${BAR}"/><path class="s lt" d="${TOP}"/><path class="dt" d="M18 29 H30"/></g>`,
  parts: { bubble: null, foam: null, bubbles: "foam", soap: null },
  motion: [
    { verb: "ring", sfx: "bubble", part: "soap", pivot: [24, 38], style: "rattle", amp: 4, tone: "none" },
    { verb: "pop", part: "bubble", scale: 1.2, tone: "pop", delay: 60 },
    { verb: "light", glow: "foam", rays: "bubbles", hold: 600, tone: "none", delay: 120 },
  ],
  pen: { 4: [27.2, 6.7], 5: [35, 5.6] },
};
