import { solid } from "./kit.js";
const C = { base: "#1FC2A0", shade: "#12957A", light: "#C8F5EA" };
const f = (v) => +v.toFixed(2);
const H = 2.2; // half the band width
// A gust band: round-capped from x0 to x1 along y, then (if r) curling up or down round a circle of radius r.
const gust = (x0, y, x1, r = 0, up = true, turn = 250) => {
  if (!r) return `M${x0} ${f(y + H)} H${x1} A${H} ${H} 0 0 0 ${x1} ${f(y - H)} H${x0} A${H} ${H} 0 0 0 ${x0} ${f(y + H)} Z`;
  const s = up ? 1 : -1, cy = y - s * r, a = ((90 - turn) * Math.PI) / 180;
  const pt = (rad) => `${f(x1 + rad * Math.cos(a))} ${f(cy + s * rad * Math.sin(a))}`;
  const [cv, cc] = up ? [0, 1] : [1, 0]; // convex / concave sweep (mirrored for a downward curl)
  return `M${x0} ${f(y + s * H)} H${x1} A${r + H} ${r + H} 0 1 ${cv} ${pt(r + H)} A${H} ${H} 0 0 ${cv} ${pt(r - H)}`
    + ` A${r - H} ${r - H} 0 1 ${cc} ${x1} ${f(y - s * H)} H${x0} A${H} ${H} 0 0 ${cv} ${x0} ${f(y + s * H)} Z`;
};
// Curl radius 5.2 leaves a 6-unit hole; turning 240 degrees keeps each tip over 3 units clear of its own band.
const G = { gustA: gust(6.2, 16.6, 30, 5.2, true, 240), gustB: gust(9.5, 24, 39), gustC: gust(6.2, 31.4, 26, 5.2, false, 240) };
const names = Object.keys(G);
export default {
  name: "wind", label: "Wind", group: "Weather & nature", story: "Gusts sweep across, one after another", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${names.map((n) => `<g data-part="${n}">${solid(G[n], C, 1.4)}</g>`).join("\n  ")}
</svg>`,
  glyph: `
  ${names.map((n) => `<g data-part="${n}"><path d="${G[n]}"/></g>`).join("")}`,
  line: `
  ${names.map((n) => `<g data-part="${n}"><path class="s" d="${G[n]}"/></g>`).join("")}`,
  parts: { gustA: null, gustB: null, gustC: null },
  motion: names.map((n, i) => ({ verb: "slide", part: n, by: [3.5, 0], hold: 160, material: "whoosh", delay: i * 110 })),
};
