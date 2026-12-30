import { solid } from "./kit.js";
const C = { base: "#1FC2A0", shade: "#12957A", light: "#C8F5EA" };
const f = (v) => +v.toFixed(2);
const HW = 2.2; // half the band width (color and glyph layers)
// A gust band: round-capped from x0 to x1 along y, then (if r) curling up or down round a circle of radius r.
const gust = (x0, y, x1, r = 0, up = true, turn = 250, H = HW) => {
  if (!r) return `M${x0} ${f(y + H)} H${x1} A${H} ${H} 0 0 0 ${x1} ${f(y - H)} H${x0} A${H} ${H} 0 0 0 ${x0} ${f(y + H)} Z`;
  const s = up ? 1 : -1, cy = y - s * r, a = ((90 - turn) * Math.PI) / 180;
  const pt = (rad) => `${f(x1 + rad * Math.cos(a))} ${f(cy + s * rad * Math.sin(a))}`;
  const [cv, cc] = up ? [0, 1] : [1, 0]; // convex / concave sweep (mirrored for a downward curl)
  return `M${x0} ${f(y + s * H)} H${x1} A${r + H} ${r + H} 0 1 ${cv} ${pt(r + H)} A${H} ${H} 0 0 ${cv} ${pt(r - H)}`
    + ` A${r - H} ${r - H} 0 1 ${cc} ${x1} ${f(y - s * H)} H${x0} A${H} ${H} 0 0 ${cv} ${x0} ${f(y + s * H)} Z`;
};
// Curl radius 5.2 leaves a 6-unit hole; turning 240 degrees keeps each tip over 3 units clear of its own band.
const G = { gustA: gust(6.2, 16.6, 30, 5.2, true, 240), gustB: gust(9.5, 24, 39), gustC: gust(6.2, 31.4, 26, 5.2, false, 240) };
// Fun is drawn from the line layer: thin bands came out mostly navy outline, so the bands there are 7-8 wide.
// That leaves room for one curl only (the top gust); the other two are straight, 3 units apart.
const GL = { gustA: gust(6, 18, 28, 5, true, 230, 3.5), gustB: gust(12, 28.5, 40, 0, true, 250, 4), gustC: gust(6, 39.5, 28, 0, true, 250, 4) };
const names = Object.keys(G);
export default {
  name: "wind", label: "Wind", group: "Weather & nature", story: "Gusts sweep across, one after another", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${names.map((n) => `<g data-part="${n}">${solid(G[n], C, 1.4)}</g>`).join("\n  ")}
</svg>`,
  glyph: `
  ${names.map((n) => `<g data-part="${n}"><path d="${G[n]}"/></g>`).join("")}`,
  line: `
  ${names.map((n) => `<g data-part="${n}"><path class="s" d="${GL[n]}"/></g>`).join("")}`,
  parts: { gustA: null, gustB: null, gustC: null },
  // One wind sound for the whole sweep (the preset lasts at least 0.7 s); the later gusts stay silent so it does not get muddy.
  motion: names.map((n, i) => ({ verb: "slide", ...(i ? { material: "none" } : { sfx: "wind", material: "whoosh" }), part: n, by: [3.5, 0], hold: 160, delay: i * 110 })),
  pen: { 0: "M3.8 18 L27.19 18 Q28.16 18 29.11 17.78 Q30.05 17.56 30.82 16.97 L31.02 16.82 Q31.86 16.18 32.34 15.25 Q32.82 14.32 32.88 13.28 Q32.94 12.23 32.57 11.25 Q32.19 10.27 31.43 9.55 L31.31 9.43 Q30.55 8.7 29.56 8.37 Q28.57 8.03 27.52 8.14 Q26.48 8.24 25.58 8.78 L22.27 10.76", 1: [42.2, 6.1], 2: [14.6, 5.6] },
};
