import { solid, gloss } from "./kit.js";
const C = { base: "#FF5A4E", shade: "#D13A30", light: "#FFD6D2" };
const NOODLE = "#FFE08A", STRAND = "#F2B933", STICK = "#C98A4B", STEAM = "#E0D6CC";
// A bowl of noodles; chopsticks pull a bundle of noodles up out of it.
const BOWL = "M5 24 H43 C43 33.5 35 40 24 40 C13 40 5 33.5 5 24 Z";
const FOOT = "M17 38 H31 V41.5 A1.5 1.5 0 0 1 29.5 43 H18.5 A1.5 1.5 0 0 1 17 41.5 Z";
const MOUND = "M8 24 C9 20.5 15 19 24 19 C33 19 39 20.5 40 24 Z";
const STICKS = [[39, 4, 22, 19], [43, 7.5, 26, 21]];
const wispL = (x, y, h = 7.5, a = 2) => `M${x} ${y} C${x - a} ${y - h / 3} ${x + a} ${y - h * 0.53} ${x} ${y - h}`;
const wispG = (x, y, h = 7.5, a = 2, w = 1.2) =>
  `M${x - w} ${y} C${x - a - w} ${y - h / 3} ${x + a - w} ${y - h * 0.53} ${x - w} ${y - h} A${w} ${w} 0 0 1 ${x + w} ${y - h} ` +
  `C${x + a + w} ${y - h * 0.53} ${x - a + w} ${y - h / 3} ${x + w} ${y} A${w} ${w} 0 0 1 ${x - w} ${y} Z`;
// Two noodle strands hang from the chopstick tips down into the bowl.
const STRANDS = [[22, 32, 13], [26, 32, 11]];
const bar = (x1, y1, x2, y2, w = 2.4) => { const L = Math.hypot(x2 - x1, y2 - y1), r = w / 2, nx = (-(y2 - y1) / L) * r, ny = ((x2 - x1) / L) * r, f = (v) => +v.toFixed(2);
  return `M${f(x1 + nx)} ${f(y1 + ny)} L${f(x2 + nx)} ${f(y2 + ny)} A${r} ${r} 0 0 0 ${f(x2 - nx)} ${f(y2 - ny)} L${f(x1 - nx)} ${f(y1 - ny)} A${r} ${r} 0 0 0 ${f(x1 + nx)} ${f(y1 + ny)} Z`; };
const STEAMS = [[12, 18], [17.5, 17]];
export default {
  name: "noodles", label: "Noodles", group: "Food", story: "Chopsticks pull noodles up, steam rises", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="steam" opacity="0" fill="none" stroke="${STEAM}" stroke-width="2.4" stroke-linecap="round">
    ${STEAMS.map(([x, y]) => `<path d="${wispL(x, y, 8)}"/>`).join("")}</g>
  <path d="${MOUND}" fill="${NOODLE}"/>
  <g data-part="lift">
    <path d="${STRANDS.map(([x, y, h]) => wispL(x, y, h, 1.5)).join(" ")}" fill="none" stroke="${STRAND}" stroke-width="2.2" stroke-linecap="round"/>
    <path d="${STICKS.map(([a, b, c, d]) => `M${a} ${b} L${c} ${d}`).join(" ")}" fill="none" stroke="${STICK}" stroke-width="2.4" stroke-linecap="round"/></g>
  <path d="${FOOT}" fill="${C.shade}"/>
  ${solid(BOWL, C, 1.6)}
  <path class="dt" d="M10 30 H38" stroke="${C.light}" stroke-width="1.8" stroke-linecap="round" stroke-dasharray="4 3"/>
  ${gloss(10, 27, 6)}
</svg>`,
  glyph: `
  <g data-part="steam" opacity="0">${STEAMS.map(([x, y]) => `<path d="${wispG(x, y, 8)}"/>`).join("")}</g>
  <path d="${MOUND}"/>
  <g data-part="lift">${STRANDS.map(([x, y, h]) => `<path d="${wispG(x, y, h, 1.5, 1.1)}"/>`).join("")}
    ${STICKS.map(([a, b, c, d]) => `<path d="${bar(a, b, c, d)}"/>`).join("")}</g>
  <path d="${FOOT}"/>
  <path class="gap" d="${BOWL}"/><path d="${BOWL}"/>
  <path class="ko dt" d="M10 29.2 H38 V30.8 H10 Z"/>`,
  line: `
  <g data-part="steam" opacity="0"><path d="${STEAMS.map(([x, y]) => wispL(x, y, 8)).join(" ")}"/></g>
  <path class="s lt" d="${MOUND}"/>
  <g data-part="lift"><path d="${STRANDS.map(([x, y, h]) => wispL(x, y, h, 1.5)).join(" ")}"/>
    <path d="${STICKS.map(([a, b, c, d]) => `M${a} ${b} L${c} ${d}`).join(" ")}"/></g>
  <path class="s" d="${FOOT}"/>
  <path class="s" d="${BOWL}"/>`,
  parts: { steam: null, lift: null },
  motion: [
    { verb: "slide", sfx: "slurp", part: "lift", by: [0, -7], hold: 520, material: "none" },
    { verb: "light", glow: "steam", hold: 600, tone: "none", delay: 150 },
  ],
  pen: { 1: "M38.77 22.07 L31.46 21.78 Q24.15 21.5 16.84 21.77 L9.23 22.06", 4: "M18.3 40.5 L29.7 40.5", 5: [39.8, 6.7] },
};
