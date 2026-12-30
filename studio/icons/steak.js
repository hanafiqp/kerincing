import { solid, gloss } from "./kit.js";
const C = { base: "#E0583F", shade: "#A83A26", light: "#FFD0C2" };
const BONE = "#FFF1DC", FAT = "#FFE3D3", STEAM = "#E6D8CF";
// Cartoon steak: a round slab with a bone ring in it and a fat edge along the top.
const STEAK = "M12 16 C20 12 30 13 37 17 C43 20.5 45 28 41 34 C37 40 27 43 18 41 C9.5 39 3.5 32 5.5 24.5 C6.5 20.5 9 17.5 12 16 Z";
const FAT_D = "M16 18.5 C24 15.8 32 17 37.5 20.5";
const disc = (cx, cy, r) => `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
const BONE_D = disc(15, 26.5, 4.6);
const wispL = (x, y, h = 7.5, a = 2) => `M${x} ${y} C${x - a} ${y - h / 3} ${x + a} ${y - h * 0.53} ${x} ${y - h}`;
const wispG = (x, y, h = 7.5, a = 2, w = 1.2) =>
  `M${x - w} ${y} C${x - a - w} ${y - h / 3} ${x + a - w} ${y - h * 0.53} ${x - w} ${y - h} A${w} ${w} 0 0 1 ${x + w} ${y - h} ` +
  `C${x + a + w} ${y - h * 0.53} ${x - a + w} ${y - h / 3} ${x + w} ${y} A${w} ${w} 0 0 1 ${x - w} ${y} Z`;
const STEAMS = [[21, 12], [28, 12]];
export default {
  name: "steak", label: "Steak", group: "Food", story: "Steak sizzles, steam rises", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="steam" opacity="0" fill="none" stroke="${STEAM}" stroke-width="2.4" stroke-linecap="round">
    ${STEAMS.map(([x, y]) => `<path d="${wispL(x, y, 8)}"/>`).join("")}</g>
  <g data-part="steak">${solid(STEAK, C, 1.6)}
    <path d="${FAT_D}" fill="none" stroke="${FAT}" stroke-width="2.2" stroke-linecap="round"/>
    <path d="${BONE_D}" fill="${BONE}"/><circle cx="15" cy="26.5" r="1.8" fill="${C.shade}"/>
    <path class="dt" d="M24 26 L29 31 M29 23.5 L35 29.5 M23 32 L27 36" fill="none" stroke="${C.shade}" stroke-width="1.8" stroke-linecap="round"/></g>
</svg>`,
  glyph: `
  <g data-part="steam" opacity="0">${STEAMS.map(([x, y]) => `<path d="${wispG(x, y, 8)}"/>`).join("")}</g>
  <g data-part="steak"><path d="${STEAK}"/>
    <path class="ko" d="${BONE_D}"/><circle cx="15" cy="26.5" r="1.8"/>
    <path class="ko dt" d="M23.3 26.7 L24.7 25.3 L29.7 30.3 L28.3 31.7 Z M28.3 24.2 L29.7 22.8 L35.7 28.8 L34.3 30.2 Z"/></g>`,
  line: `
  <g data-part="steam" opacity="0"><path d="${STEAMS.map(([x, y]) => wispL(x, y, 8)).join(" ")}"/></g>
  <g data-part="steak"><path class="s" d="${STEAK}"/><path d="${FAT_D}"/>
    <path class="s lt" d="${BONE_D}"/><path class="dt" d="M25 27 L30 32"/></g>`,
  parts: { steam: null, steak: null },
  motion: [
    { verb: "press", sfx: "none", part: "steak", depth: 1.5 },
    { verb: "light", sfx: "sizzle", glow: "steam", hold: 700, tone: "none", delay: 60 },
  ],
  pen: { 1: [36.2, 7.3] },
};
