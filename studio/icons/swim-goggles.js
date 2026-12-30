import { solid } from "./kit.js";
const C = { base: "#1FC1D1", shade: "#0E98A8", light: "#DDF8FB", strap: "#FF6FAE", strapShade: "#D94B8C" };
// Swim goggles seen from the front: two lens frames joined by a nose bridge,
// the strap looping up behind them (as it goes round the head).
const oval = (cx, cy, rx, ry) => `M${cx - rx} ${cy} C${cx - rx} ${cy - ry * 0.56} ${cx - rx * 0.56} ${cy - ry} ${cx} ${cy - ry} C${cx + rx * 0.56} ${cy - ry} ${cx + rx} ${cy - ry * 0.56} ${cx + rx} ${cy} C${cx + rx} ${cy + ry * 0.56} ${cx + rx * 0.56} ${cy + ry} ${cx} ${cy + ry} C${cx - rx * 0.56} ${cy + ry} ${cx - rx} ${cy + ry * 0.56} ${cx - rx} ${cy} Z`;
const FRAME_L = oval(13.5, 30, 8.5, 7.5), FRAME_R = oval(34.5, 30, 8.5, 7.5);
// A small glint on each tinted lens.
const glint = (cx, cy) => `M${cx - 3} ${cy + 0.8} C${cx - 3} ${cy - 1.6} ${cx - 1} ${cy - 2.6} ${cx + 1.2} ${cy - 2.6} C${cx + 2.2} ${cy - 2.6} ${cx + 2.2} ${cy - 1.2} ${cx + 1.2} ${cy - 0.9} C${cx} ${cy - 0.5} ${cx - 0.6} ${cy + 0.2} ${cx - 1} ${cy + 1.2} C${cx - 1.6} ${cy + 2.4} ${cx - 3} ${cy + 2.2} ${cx - 3} ${cy + 0.8} Z`;
const LENS_L = glint(11.5, 29), LENS_R = glint(32.5, 29);
const BRIDGE = "M20 27.5 H28 V31.5 H20 Z";
// Strap: a 4-unit band from one frame's outer edge, up and over, to the other.
const STRAP = "M5.5 29 C4 9.5 44 9.5 42.5 29 L37.5 29 C38 16.5 10 16.5 10.5 29 Z";
const BUBBLES = [[24, 23, 2.6], [18.5, 9.5, 2.3], [28, 6, 2]];
export default {
  name: "swim-goggles", label: "Swim goggles", group: "Sports", story: "Goggles bob up, bubbles rise", color: C.base, accent: C.strap,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="bubbles" opacity="0">${BUBBLES.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${C.light}"/>`).join("")}</g>
  <g data-part="goggles">
    ${solid(STRAP, { base: C.strap, shade: C.strapShade }, 1)}
    <path d="${BRIDGE}" fill="${C.shade}"/>
    ${solid(FRAME_L, C, 1.4)}${solid(FRAME_R, C, 1.4)}
    <path d="${LENS_L}" fill="${C.light}"/><path d="${LENS_R}" fill="${C.light}"/></g>
</svg>`,
  glyph: `
  <g data-part="bubbles" opacity="0">${BUBBLES.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join("")}</g>
  <g data-part="goggles"><path d="${STRAP}"/><path d="${BRIDGE}"/>
    <path class="gap" d="${FRAME_L}"/><path d="${FRAME_L}"/><path class="gap" d="${FRAME_R}"/><path d="${FRAME_R}"/>
    <path class="ko" d="${LENS_L}"/><path class="ko" d="${LENS_R}"/></g>`,
  line: `
  <g data-part="bubbles" opacity="0">${BUBBLES.map(([x, y, r]) => `<circle class="s lt" cx="${x}" cy="${y}" r="${r}"/>`).join("")}</g>
  <g data-part="goggles"><path class="s ac" d="${STRAP}"/><path class="s" d="${BRIDGE}"/>
    <path class="s" d="${FRAME_L}"/><path class="s" d="${FRAME_R}"/>
    <path class="s lt" d="${LENS_L}"/><path class="s lt" d="${LENS_R}"/></g>`,
  parts: { bubbles: null, goggles: null },
  motion: [
    { verb: "slide", sfx: "bubble", part: "goggles", by: [0, -3], hold: 260, material: "none" },
    { verb: "light", glow: "bubbles", hold: 380, tone: "none", delay: 80 },
    { verb: "slide", part: "bubbles", by: [0, -4], hold: 300, material: "none", delay: 80 },
  ],
  pen: { 3: "M7.94 28.09 L8.18 26.7 Q8.37 25.56 8.83 24.51 Q9.3 23.45 10 22.55 Q10.72 21.63 11.62 20.89 L11.68 20.83 Q12.65 20.04 13.79 19.54 L15.23 18.91 Q17.82 17.78 20.61 17.43 L20.91 17.39 Q24 17 27.09 17.39 L27.39 17.43 Q30.18 17.78 32.77 18.91 L34.21 19.54 Q35.35 20.04 36.32 20.83 L36.38 20.89 Q37.28 21.63 37.99 22.54 Q38.7 23.45 39.17 24.51 Q39.63 25.56 39.82 26.7 L40.06 28.09", 4: "M21.3 29.5 L26.7 29.5", 5: [32.6, 5.6], 6: [28.4, 5.6] },
};
