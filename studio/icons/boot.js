import { solid, gloss } from "./kit.js";
const C = { base: "#FFC02E", shade: "#D9930A", light: "#FFF1C9", water: "#3FA9F5", waterShade: "#2784C9" };
// Rubber rain boot, toe to the right, standing in a puddle.
const BOOT = "M12 7 H25 A2 2 0 0 1 27 9 V20.5 C27 24 30 24.4 33 25 C38 26 41 29 41 34 V37 A2 2 0 0 1 39 39 H12 A2 2 0 0 1 10 37 V9 A2 2 0 0 1 12 7 Z";
const SOLE = "M10 34.5 H41 V37 A2.5 2.5 0 0 1 38.5 39.5 H12.5 A2.5 2.5 0 0 1 10 37 Z";
const CUFF = "M11 6 H26 A2 2 0 0 1 28 8 V10.5 A2 2 0 0 1 26 12.5 H11 A2 2 0 0 1 9 10.5 V8 A2 2 0 0 1 11 6 Z";
const PUDDLE = "M4 40.5 C4 37.6 13 36 24 36 C35 36 44 37.6 44 40.5 C44 43 35 44 24 44 C13 44 4 43 4 40.5 Z";
const drop = (x, y, a) => `M${x} ${y} C${x + 2.6} ${y + 3.4} ${x + 2.4} ${y + 6.4} ${x} ${y + 6.4} C${x - 2.4} ${y + 6.4} ${x - 2.6} ${y + 3.4} ${x} ${y} Z`;
const DROPS = [[5.5, 25, -20], [42.5, 17, 20], [35.5, 14.5, 8]];
const drops = (extra) => DROPS.map(([x, y, a]) => `<path ${extra} d="${drop(x, y)}" transform="rotate(${a} ${x} ${y + 4})"/>`).join("");
export default {
  name: "boot", label: "Boot", group: "Clothing", story: "Rain boot stomps, the puddle splashes", color: C.base, accent: C.water, glowColor: C.water,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="puddle"><path d="${PUDDLE}" fill="${C.water}"/></g>
  <g data-part="splash" opacity="0">${drops(`fill="${C.water}"`)}</g>
  <g data-part="boot"><path d="${BOOT}" fill="${C.base}"/>
    <path d="${SOLE}" fill="${C.shade}"/>
    <path d="${CUFF}" fill="${C.light}"/>
    <path class="hl" d="M14 16.5 V27" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="2" stroke-linecap="round"/></g>
</svg>`,
  glyph: `
  <g data-part="puddle"><path d="${PUDDLE}"/></g>
  <g data-part="splash" opacity="0">${drops("")}</g>
  <g data-part="boot"><path class="gap" d="${BOOT}"/><path d="${BOOT}"/>
    <rect class="ko" x="9" y="12" width="19" height="1.8"/><rect class="ko" x="10" y="33" width="32" height="1.8"/></g>`,
  line: `
  <g data-part="puddle"><path class="s ac" d="${PUDDLE}"/></g>
  <g data-part="splash" opacity="0">${drops(`class="lit"`)}</g>
  <g data-part="boot"><path class="s" d="${BOOT}"/><path class="dt" d="M11 34 H40"/><path class="s lt" d="${CUFF}"/></g>`,
  parts: { puddle: null, splash: null, boot: null },
  motion: [
    { verb: "slide", part: "boot", by: [0, -5], hold: 60, material: "none", sfx: "water", sfxAt: 440 },
    { verb: "pop", part: "puddle", scale: 1.08, tone: "beat", delay: 430 },
    { verb: "light", glow: "splash", tone: "none", hold: 220, delay: 430 },
  ],
  pen: { 0: "M5.3 40.15 L42.7 40.15", 4: [24.8, 7.4], 6: "M10.3 9.25 L26.7 9.25" },
};
