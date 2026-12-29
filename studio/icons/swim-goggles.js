import { solid } from "./kit.js";
const C = { base: "#1FC1D1", shade: "#0E98A8", light: "#DDF8FB", strap: "#FF6FAE", strapShade: "#D94B8C" };
// Swim goggles seen from the front: two lens frames joined by a nose bridge,
// the strap looping up behind them (as it goes round the head).
const oval = (cx, cy, rx, ry) => `M${cx - rx} ${cy} C${cx - rx} ${cy - ry * 0.56} ${cx - rx * 0.56} ${cy - ry} ${cx} ${cy - ry} C${cx + rx * 0.56} ${cy - ry} ${cx + rx} ${cy - ry * 0.56} ${cx + rx} ${cy} C${cx + rx} ${cy + ry * 0.56} ${cx + rx * 0.56} ${cy + ry} ${cx} ${cy + ry} C${cx - rx * 0.56} ${cy + ry} ${cx - rx} ${cy + ry * 0.56} ${cx - rx} ${cy} Z`;
const FRAME_L = oval(13.5, 30, 8.5, 7.5), FRAME_R = oval(34.5, 30, 8.5, 7.5);
const LENS_L = oval(13.5, 30, 5.2, 4.3), LENS_R = oval(34.5, 30, 5.2, 4.3);
const BRIDGE = "M20 27.5 H28 V31.5 H20 Z";
// Strap: a 4-unit band from one frame's outer edge, up and over, to the other.
const STRAP = "M6 29 C5 11 43 11 42 29 L38 29 C38.5 16 9.5 16 10 29 Z";
const BUBBLES = [[24, 19, 2.4], [20, 12, 1.9], [27, 7, 1.6]];
export default {
  name: "swim-goggles", label: "Swim goggles", group: "Sports", story: "Goggles bob up, bubbles rise", color: C.base, accent: C.strap,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="bubbles" opacity="0">${BUBBLES.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${C.light}"/>`).join("")}</g>
  <g data-part="goggles">
    ${solid(STRAP, { base: C.strap, shade: C.strapShade }, 1)}
    <path d="${BRIDGE}" fill="${C.shade}"/>
    ${solid(FRAME_L, C, 1.4)}${solid(FRAME_R, C, 1.4)}
    <path d="${LENS_L}" fill="${C.light}"/><path d="${LENS_R}" fill="${C.light}"/>
    <path class="hl" d="M10.5 28.5 A3.5 3 0 0 1 13 26.8 M31.5 28.5 A3.5 3 0 0 1 34 26.8" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/></g>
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
};
