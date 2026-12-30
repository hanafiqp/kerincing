import { solid, gloss } from "./kit.js";
const C = { base: "#E5484D", shade: "#B42A31", light: "#FFDADB", rice: "#FFFCF4", riceShade: "#E9E0CF", stick: "#C98B4F", steam: "#E2D6D6" };
// Rice bowl seen from the side, heaped with rice, chopsticks resting in it. The chopsticks click and lift a bite; steam rises.
const BOWL = "M6 24 H42 C42 33.5 34 39.5 24 39.5 C14 39.5 6 33.5 6 24 Z";
const FOOT = "M17 38 H31 V41.5 A2 2 0 0 1 29 43.5 H19 A2 2 0 0 1 17 41.5 Z";
const RICE = "M7.5 24.5 C7.5 18 15 13.5 24 13.5 C33 13.5 40.5 18 40.5 24.5 Z";
const STICKS = [[25, 17, 38, 4], [28, 18.5, 43, 7.5]];
const wispL = (x, y, h = 7.5, a = 2) => `M${x} ${y} C${x - a} ${y - h / 3} ${x + a} ${y - h * 0.53} ${x} ${y - h}`;
const wispG = (x, y, h = 7.5, a = 2, w = 1.2) =>
  `M${x - w} ${y} C${x - a - w} ${y - h / 3} ${x + a - w} ${y - h * 0.53} ${x - w} ${y - h} A${w} ${w} 0 0 1 ${x + w} ${y - h} ` +
  `C${x + a + w} ${y - h * 0.53} ${x - a + w} ${y - h / 3} ${x + w} ${y} A${w} ${w} 0 0 1 ${x - w} ${y} Z`;
// A filled bar with round ends (the glyph layer has no strokes).
const bar = (x1, y1, x2, y2, w = 2.6) => { const L = Math.hypot(x2 - x1, y2 - y1), r = w / 2, nx = (-(y2 - y1) / L) * r, ny = ((x2 - x1) / L) * r, f = (v) => +v.toFixed(2);
  return `M${f(x1 + nx)} ${f(y1 + ny)} L${f(x2 + nx)} ${f(y2 + ny)} A${r} ${r} 0 0 0 ${f(x2 - nx)} ${f(y2 - ny)} L${f(x1 - nx)} ${f(y1 - ny)} A${r} ${r} 0 0 0 ${f(x1 + nx)} ${f(y1 + ny)} Z`; };
export default {
  name: "rice-bowl", label: "Rice bowl", group: "Restaurant & bar", story: "Chopsticks click, lift a bite, steam puffs", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="steam" opacity="0" fill="none" stroke="${C.steam}" stroke-width="2.4" stroke-linecap="round">
    <path d="${wispL(13, 15, 8)}"/><path d="${wispL(19.5, 12, 7)}"/></g>
  ${solid(RICE, { base: C.rice, shade: C.riceShade }, 0)}
  <circle class="dt" cx="16" cy="19" r="1" fill="${C.riceShade}"/><circle class="dt" cx="22" cy="17" r="1" fill="${C.riceShade}"/><circle class="dt" cx="31" cy="20" r="1" fill="${C.riceShade}"/>
  <g data-part="sticks">
    ${STICKS.map(([a, b, c, d]) => `<path d="M${a} ${b} L${c} ${d}" stroke="${C.stick}" stroke-width="2.6" stroke-linecap="round"/>`).join("")}
    <circle data-part="bite" cx="26" cy="19" r="2.6" fill="${C.rice}" opacity="0"/></g>
  ${solid(FOOT, C, 1)}
  ${solid(BOWL, C, 1.6)}
  <rect class="dt" x="10" y="29" width="28" height="1.8" rx=".9" fill="${C.light}" opacity=".6"/>
  <path class="hl" d="M10 28 C11.5 31.5 14 34 17 35.5" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="2" stroke-linecap="round"/>
</svg>`,
  glyph: `
  <g data-part="steam" opacity="0"><path d="${wispG(13, 15, 8)}"/><path d="${wispG(19.5, 12, 7)}"/></g>
  <path d="${RICE}"/>
  <g data-part="sticks">${STICKS.map(([a, b, c, d]) => `<path class="gap" d="${bar(a, b, c, d)}"/><path d="${bar(a, b, c, d)}"/>`).join("")}
    <circle data-part="bite" cx="26" cy="19" r="2.6" opacity="0"/></g>
  <path d="${FOOT}"/>
  <path class="gap" d="${BOWL}"/><path d="${BOWL}"/>`,
  line: `
  <g data-part="steam" opacity="0"><path d="${wispL(13, 15, 8)}"/><path d="${wispL(19.5, 12, 7)}"/></g>
  <path class="s lt" d="${RICE}"/>
  <g data-part="sticks"><path d="${STICKS.map(([a, b, c, d]) => `M${a} ${b} L${c} ${d}`).join(" ")}"/>
    <circle data-part="bite" class="s lt" cx="26" cy="19" r="2.6" opacity="0"/></g>
  <path class="s" d="${FOOT}"/>
  <path class="s" d="${BOWL}"/>`,
  parts: { steam: null, sticks: null, bite: "sticks" },
  motion: [
    { verb: "slide", part: "sticks", by: [3, -7], material: "switch", hold: 450 },
    { verb: "light", glow: ["bite", "steam"], hold: 400, tone: "none", delay: 60 },
  ],
  pen: { 2: [12.8, 5.8], 5: "M18.3 40.75 L29.7 40.75", 6: [44, 6.5] },
};
