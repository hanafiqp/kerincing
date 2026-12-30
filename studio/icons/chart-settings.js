import { solid, gloss } from "./kit.js";
const C = { base: "#3B82F6", shade: "#2563D6", light: "#D3E3FF", gear: "#FFB020", gearShade: "#D98A00" };
// Small bar chart, shared by chart-search, chart-settings and kpi-target; the badge sits low on the right.
const BOARD = "M8 4 H35 A4 4 0 0 1 39 8 V33 A4 4 0 0 1 35 37 H8 A4 4 0 0 1 4 33 V8 A4 4 0 0 1 8 4 Z";
const BARS = [["bar1", 8.5, 21], ["bar2", 16.5, 15], ["bar3", 24.5, 9]];
const bar = (x, y) => `<rect x="${x}" y="${y}" width="6" height="${32 - y}" rx="1.8"/>`;
const bars = (attrs) => BARS.map(([n, x, y]) => `<g data-part="${n}">${bar(x, y).replace("<rect", `<rect ${attrs}`)}</g>`).join("");
// Gear with six fat teeth and a round hole.
const [CX, CY] = [34, 33.5];
const at = (r, deg) => [CX + r * Math.cos((deg * Math.PI) / 180), CY + r * Math.sin((deg * Math.PI) / 180)];
const f = (n) => +n.toFixed(2);
const round = (pts, r) => pts.map((p, i) => { // polygon with every corner rounded
  const a = pts[(i + pts.length - 1) % pts.length], b = pts[(i + 1) % pts.length];
  const la = Math.hypot(a[0] - p[0], a[1] - p[1]), lb = Math.hypot(b[0] - p[0], b[1] - p[1]), k = Math.min(r, la / 2, lb / 2);
  return `${i ? "L" : "M"}${f(p[0] + ((a[0] - p[0]) * k) / la)} ${f(p[1] + ((a[1] - p[1]) * k) / la)} Q${f(p[0])} ${f(p[1])} ${f(p[0] + ((b[0] - p[0]) * k) / lb)} ${f(p[1] + ((b[1] - p[1]) * k) / lb)}`;
}).join(" ") + " Z";
const GEAR = round([0, 1, 2, 3, 4, 5].flatMap((i) => { const t = i * 60 - 90; return [at(7.6, t - 21), at(10.8, t - 14), at(10.8, t + 14), at(7.6, t + 21)]; }), 1.6);
const HOLE = `cx="${CX}" cy="${CY}" r="3.2"`;
export default {
  name: "chart-settings", label: "Chart settings", group: "Charts", story: "Gear turns, the bars adjust", color: C.base, accent: C.gear,
  body: "metal", size: 0.7,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(BOARD, C)}${gloss(9, 6, 8)}
  ${bars(`fill="${C.light}"`)}
  <g data-part="gear">${solid(GEAR, { base: C.gear, shade: C.gearShade }, 1.4)}<circle ${HOLE} fill="#FFF4DC"/></g>
</svg>`,
  glyph: `
  <path d="${BOARD}"/>
  ${bars(`class="ko"`)}
  <g data-part="gear"><path class="gap" d="${GEAR}"/><path d="${GEAR}"/><circle class="ko" ${HOLE}/></g>`,
  line: `
  <path class="s" d="${BOARD}"/>
  ${bars(`class="s lt"`)}
  <g data-part="gear"><path class="s ac" d="${GEAR}"/><circle class="s lt" ${HOLE}/></g>`,
  parts: { bar1: null, bar2: null, bar3: null, gear: null },
  glass: { front: ["gear"] },
  motion: [
    { verb: "spin", part: "gear", pivot: [CX, CY], turns: 1, duration: 800, sound: "whirr", sfx: "cog" },
    ...BARS.map(([n, x], i) => ({ verb: "open", part: n, hinge: [x + 3, 32], mode: "fold", fold: [1.5, 0.5, 0.6][i], hold: 200, delay: 60 + i * 80, sfx: "none" })),
  ],
  pen: { 0: [35, 7.4], 1: "M11.5 22.3 L11.5 30.7", 2: "M19.5 16.3 L19.5 30.7", 3: "M27.5 10.3 L27.5 30.7" },
};
