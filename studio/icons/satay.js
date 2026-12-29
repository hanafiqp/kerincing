import { solid } from "./kit.js";
const C = { base: "#E06A35", shade: "#B04A1E", light: "#FFE0C9", grill: "#8E5A3C", grillShade: "#6A3F27", coal: "#FFB547", stick: "#E9C27F", smoke: "#C9CED6" };
// Satay on a charcoal grill: two bamboo skewers of three meat pieces each, turned over the coals.
// Each skewer's meat is one bumpy shape (one outline, not three) to keep the fun style light.
const MEAT = (x0, yc) => `M${x0 + 2} ${yc - 3.5} H${x0 + 5.5} Q${x0 + 7} ${yc - 1.8} ${x0 + 8.5} ${yc - 3.5} H${x0 + 12.5} Q${x0 + 14} ${yc - 1.8} ${x0 + 15.5} ${yc - 3.5} H${x0 + 19} A2 2 0 0 1 ${x0 + 21} ${yc - 1.5} V${yc + 1.5} A2 2 0 0 1 ${x0 + 19} ${yc + 3.5} H${x0 + 15.5} Q${x0 + 14} ${yc + 1.8} ${x0 + 12.5} ${yc + 3.5} H${x0 + 8.5} Q${x0 + 7} ${yc + 1.8} ${x0 + 5.5} ${yc + 3.5} H${x0 + 2} A2 2 0 0 1 ${x0} ${yc + 1.5} V${yc - 1.5} A2 2 0 0 1 ${x0 + 2} ${yc - 3.5} Z`;
const GRILL = "M6 30.5 H42 L39.5 39.5 A2 2 0 0 1 37.6 41 H10.4 A2 2 0 0 1 8.5 39.5 Z";
const B = { x0: 19, yc: 20, s0: 9, s1: 43 }, F = { x0: 13, yc: 26, s0: 4, s1: 37 };
const wisp = (x, y, h = 8, a = 2) => `M${x} ${y} C${x - a} ${y - h / 3} ${x + a} ${y - h * 0.53} ${x} ${y - h}`;
const wispG = (x, y, h = 8, a = 2, w = 1.2) =>
  `M${x - w} ${y} C${x - a - w} ${y - h / 3} ${x + a - w} ${y - h * 0.53} ${x - w} ${y - h} A${w} ${w} 0 0 1 ${x + w} ${y - h} ` +
  `C${x + a + w} ${y - h * 0.53} ${x - a + w} ${y - h / 3} ${x + w} ${y} A${w} ${w} 0 0 1 ${x - w} ${y} Z`;
const skewerC = (name, k) => `<g data-part="${name}">
    <rect x="${k.s0}" y="${k.yc - 0.9}" width="${k.s1 - k.s0}" height="1.8" rx=".9" fill="${C.stick}"/>
    ${solid(MEAT(k.x0, k.yc), C, 1.2)}
    <rect class="dt" x="${k.x0 + 2}" y="${k.yc - 2.2}" width="3" height="1.4" rx=".7" fill="${C.light}" opacity=".6"/>
    <rect class="dt" x="${k.x0 + 9}" y="${k.yc - 2.2}" width="3" height="1.4" rx=".7" fill="${C.light}" opacity=".6"/></g>`;
export default {
  name: "satay", label: "Satay", group: "Indonesia", story: "Skewers turn on the coals, smoke rises", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="smoke" opacity="0"><g data-part="puffs" fill="none" stroke="${C.smoke}" stroke-width="2.4" stroke-linecap="round">
    <path d="${wisp(22, 14)}"/><path d="${wisp(30, 13)}"/></g></g>
  ${solid(GRILL, { base: C.grill, shade: C.grillShade }, 1.2)}
  <rect x="7" y="30.5" width="34" height="2.2" rx="1.1" fill="${C.coal}"/>
  <g class="dt" fill="${C.grillShade}"><rect x="13" y="35" width="3" height="2.4" rx="1"/><rect x="22.5" y="35" width="3" height="2.4" rx="1"/><rect x="32" y="35" width="3" height="2.4" rx="1"/></g>
  ${skewerC("skewerB", B)}
  ${skewerC("skewerF", F)}
</svg>`,
  glyph: `
  <g data-part="smoke" opacity="0"><g data-part="puffs"><path d="${wispG(22, 14)}"/><path d="${wispG(30, 13)}"/></g></g>
  <path d="${GRILL}"/><rect class="ko dt" x="13" y="35" width="9" height="2.4" rx="1.2"/>
  <g data-part="skewerB"><rect x="${B.s0}" y="${B.yc - 1}" width="${B.s1 - B.s0}" height="2" rx="1"/><path class="gap" d="${MEAT(B.x0, B.yc)}"/><path d="${MEAT(B.x0, B.yc)}"/></g>
  <g data-part="skewerF"><rect class="gap" x="${F.s0}" y="${F.yc - 1}" width="${F.s1 - F.s0}" height="2" rx="1"/><rect x="${F.s0}" y="${F.yc - 1}" width="${F.s1 - F.s0}" height="2" rx="1"/>
    <path class="gap" d="${MEAT(F.x0, F.yc)}"/><path d="${MEAT(F.x0, F.yc)}"/></g>`,
  line: `
  <g data-part="smoke" opacity="0"><g data-part="puffs"><path d="${wisp(22, 14)}"/><path d="${wisp(30, 13)}"/></g></g>
  <path class="s" d="${GRILL}"/>
  <g data-part="skewerB"><path d="M${B.s0} ${B.yc} H${B.s1}"/><path class="s" d="${MEAT(B.x0, B.yc)}"/></g>
  <g data-part="skewerF"><path d="M${F.s0} ${F.yc} H${F.s1}"/><path class="s" d="${MEAT(F.x0, F.yc)}"/></g>`,
  parts: { smoke: null, puffs: "smoke", skewerB: null, skewerF: null },
  motion: [
    { verb: "open", sfx: "sizzle", part: "skewerF", hinge: [24, 26], mode: "fold", fold: -1, hold: 120 },
    { verb: "open", part: "skewerB", hinge: [30, 20], mode: "fold", fold: -1, hold: 120, delay: 160, material: "soft" },
    { verb: "light", glow: "smoke", rays: "puffs", hold: 700, tone: "none", delay: 200 },
  ],
};
