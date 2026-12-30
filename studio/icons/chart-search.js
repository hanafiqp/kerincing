import { solid, gloss } from "./kit.js";
const C = { base: "#3B82F6", shade: "#2563D6", light: "#D3E3FF", rim: "#FF8A3D", rimShade: "#D9651A", lens: "#FFF4DC" };
// Small bar chart, shared by chart-search, chart-settings and kpi-target; the badge sits low on the right.
const BOARD = "M8 4 H35 A4 4 0 0 1 39 8 V33 A4 4 0 0 1 35 37 H8 A4 4 0 0 1 4 33 V8 A4 4 0 0 1 8 4 Z";
const BARS = [["bar1", 8.5, 21], ["bar2", 16.5, 15], ["bar3", 24.5, 9]];
const bar = (x, y) => `<rect x="${x}" y="${y}" width="6" height="${32 - y}" rx="1.8"/>`;
const bars = (attrs) => BARS.map(([n, x, y]) => `<g data-part="${n}">${bar(x, y).replace("<rect", `<rect ${attrs}`)}</g>`).join("");
const HANDLE = "M35.6 38.6 L40.6 43.6 A2.6 2.6 0 0 0 44.2 39.9 L39.2 34.9 Z";
const RIM = `cx="32.5" cy="31.5" r="8.8"`, LENS = `cx="32.5" cy="31.5" r="5.4"`;
export default {
  name: "chart-search", label: "Search in chart", group: "Charts", story: "Magnifier checks the bars one by one", color: C.base, accent: C.rim,
  body: "glass", size: 0.9,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="board">${solid(BOARD, C)}${gloss(9, 6, 8)}</g>
  ${bars(`fill="${C.light}"`)}
  <g data-part="glass"><path d="${HANDLE}" fill="${C.rimShade}"/><circle ${RIM} fill="${C.rim}"/><circle ${LENS} fill="${C.lens}"/></g>
</svg>`,
  glyph: `
  <g data-part="board"><path d="${BOARD}"/></g>
  ${bars(`class="ko"`)}
  <g data-part="glass"><path class="gap" d="${HANDLE}"/><circle class="gap" ${RIM}/><path d="${HANDLE}"/><circle ${RIM}/><circle class="ko" ${LENS}/></g>`,
  line: `
  <g data-part="board"><path class="s" d="${BOARD}"/></g>
  ${bars(`class="s lt"`)}
  <g data-part="glass"><path class="s ac" d="${HANDLE}"/><circle class="s ac" ${RIM}/><circle class="s lt" ${LENS}/></g>`,
  parts: { board: null, bar1: null, bar2: null, bar3: null, glass: null },
  glass: { front: ["glass"], back: ["board"] },
  motion: [
    { verb: "slide", part: "glass", by: [-15, -5], hold: 380, material: "none", sfx: "look" },
    { verb: "pop", part: "bar1", scale: 1.15, origin: "50% 100%", delay: 300, tone: "none", sfx: "none" },
    { verb: "pop", part: "bar3", scale: 1.1, origin: "50% 100%", delay: 860, tone: "none", sfx: "none" },
  ],
  pen: { 0: [35, 7.4], 1: "M11.5 22.3 L11.5 30.7", 2: "M19.5 16.3 L19.5 30.7", 3: "M27.5 10.3 L27.5 30.7" },
};
