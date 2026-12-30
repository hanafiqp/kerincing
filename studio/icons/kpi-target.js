import { solid, gloss } from "./kit.js";
const C = { base: "#3B82F6", shade: "#2563D6", light: "#D3E3FF", ring: "#FF5D5D", ringShade: "#D13B3B", inner: "#FFF4E6" };
// Small bar chart, shared by chart-search, chart-settings and kpi-target; the badge sits low on the right.
const BOARD = "M8 4 H35 A4 4 0 0 1 39 8 V33 A4 4 0 0 1 35 37 H8 A4 4 0 0 1 4 33 V8 A4 4 0 0 1 8 4 Z";
const BARS = [["bar1", 8.5, 21], ["bar2", 16.5, 15], ["bar3", 24.5, 9]];
const bar = (x, y) => `<rect x="${x}" y="${y}" width="6" height="${32 - y}" rx="1.8"/>`;
const bars = (attrs) => BARS.map(([n, x, y]) => `<g data-part="${n}">${bar(x, y).replace("<rect", `<rect ${attrs}`)}</g>`).join("");
const ring = (r) => `cx="34" cy="33.5" r="${r}"`;
const disc = (r) => `M${34 - r} 33.5 a${r} ${r} 0 1 0 ${2 * r} 0 a${r} ${r} 0 1 0 ${-2 * r} 0 Z`;
export default {
  name: "kpi-target", label: "KPI target", group: "Charts", story: "Bars grow until the target is hit", color: C.base, accent: C.ring,
  body: "ui", size: 1.3,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(BOARD, C)}${gloss(9, 6, 8)}
  ${bars(`fill="${C.light}"`)}
  <g data-part="target"><circle class="sh" cx="34" cy="34.9" r="10.3" fill="${C.ringShade}"/><circle ${ring(10.3)} fill="${C.ring}"/><circle ${ring(6.4)} fill="${C.inner}"/><circle ${ring(2.8)} fill="${C.ring}"/></g>
</svg>`,
  glyph: `
  <path d="${BOARD}"/>
  ${bars(`class="ko"`)}
  <g data-part="target"><circle class="gap" ${ring(10.3)}/><path fill-rule="evenodd" d="${disc(10.3)} ${disc(6.8)}"/><circle ${ring(3.2)}/></g>`,
  line: `
  <path class="s" d="${BOARD}"/>
  ${bars(`class="s lt"`)}
  <g data-part="target"><circle class="s ac" ${ring(10.3)}/><circle class="s lt" ${ring(6)}/><circle class="dot" ${ring(2)}/></g>`,
  parts: { bar1: null, bar2: null, bar3: null, target: null },
  glass: { front: ["target"] },
  motion: [
    ...BARS.map(([n, x], i) => ({ verb: "open", part: n, hinge: [x + 3, 32], mode: "fold", fold: 0.3, hold: 0, delay: i * 110, sfx: "none" })),
    { verb: "pop", part: "target", scale: 1.2, delay: 560, tone: "none", sfx: "success" },
  ],
  pen: { 0: [35, 7.4], 1: "M11.5 22.3 L11.5 30.7", 2: "M19.5 16.3 L19.5 30.7", 3: "M27.5 10.3 L27.5 30.7" },
};
