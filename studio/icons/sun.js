import { solid } from "./kit.js";
const C = { base: "#FFB01F", shade: "#E68A00", light: "#FFEBB0", ray: "#FF9A1F" };
const disc = (cx, cy, r) => `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
const BODY = disc(24, 24, 9), CORE = disc(24, 24, 4.6);
// One ray: a short capsule above the disc, turned round the middle 8 times (45 degrees apart).
const RAY = "M21.2 6.8 A2.8 2.8 0 0 1 26.8 6.8 V9.2 A2.8 2.8 0 0 1 21.2 9.2 Z";
const rays = (attrs = "") => [0, 45, 90, 135, 180, 225, 270, 315]
  .map((a) => `<path${attrs} d="${RAY}" transform="rotate(${a} 24 24)"/>`).join("");
export default {
  name: "sun", label: "Sun", group: "Weather & nature", story: "Rays turn slowly, the sun glows warm", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="rays">${rays(` fill="${C.ray}"`)}</g>
  ${solid(BODY, C, 1.5)}
  <path data-part="core" d="${disc(24, 24, 5.4)}" fill="${C.light}" opacity="0"/>
  <path class="hl" d="M17.6 21.5 A7 7 0 0 1 21.5 17.6" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="2" stroke-linecap="round"/>
</svg>`,
  glyph: `
  <g data-part="rays">${rays()}</g>
  <path d="${BODY}"/>
  <path data-part="core" class="lit" d="${CORE}" opacity="0"/>`,
  line: `
  <g data-part="rays">${rays(' class="s"')}</g>
  <path class="s" d="${BODY}"/>
  <path data-part="core" class="s lt" d="${CORE}" opacity="0"/>`,
  parts: { rays: null, core: null },
  motion: [
    { verb: "spin", part: "rays", pivot: [24, 24], turns: 0.25, duration: 1600, sound: "none" },
    { verb: "light", glow: "core", hold: 900, tone: "ping" },
  ],
  pen: { 0: "M24 5.4 V9.8", 1: "M24 5.4 V9.8", 2: "M24 5.4 V9.8", 3: "M24 5.4 V9.8", 4: "M24 5.4 V9.8", 5: "M24 5.4 V9.8", 6: "M24 5.4 V9.8", 7: "M24 5.4 V9.8", 8: [30.2, 6.2] },
};
