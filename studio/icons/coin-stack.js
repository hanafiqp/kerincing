import { solid } from "./kit.js";
const C = { base: "#F2B51C", shade: "#C98A0A", light: "#FCE49A" };
const band = (x, y) => `M${x + 2.5} ${y} H${x + 21.5} A2.5 2.5 0 0 1 ${x + 21.5} ${y + 5} H${x + 2.5} A2.5 2.5 0 0 1 ${x + 2.5} ${y} Z`;
// Bottom coin first, so each coin's shade lies on the one below it as a seam.
// Line style: fewer, taller coins, so the lines keep 3+ units apart at small sizes.
const tall = (x, y) => `M${x + 3} ${y} H${x + 21} A3 3 0 0 1 ${x + 21} ${y + 7.5} H${x + 3} A3 3 0 0 1 ${x + 3} ${y} Z`;
const COINS = [[12, 39], [13.2, 34], [12, 29], [12.8, 24], [11.6, 19], [12.6, 14]];
const stack = COINS.map(([x, y]) => solid(band(x, y), C, 1.2)).join("");
export default {
  name: "coin-stack", label: "Coin stack", group: "Front desk", story: "Top coin hops up, lands with a clink", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="stack">${stack}
    <rect class="hl" x="15" y="25.5" width="6" height="1.6" rx=".8" fill="#fff" opacity=".4"/></g>
  <g data-part="coin">${solid(band(12, 9.5), C, 1.2)}
    <ellipse cx="24" cy="9.5" rx="12" ry="3.5" fill="${C.light}"/>
    <ellipse class="dt" cx="24" cy="9.5" rx="7.5" ry="1.8" fill="none" stroke="${C.shade}" stroke-width="1.6"/></g>
</svg>`,
  glyph: `
  <g data-part="stack">${COINS.map(([x, y]) => `<path class="gap" d="${band(x, y)}"/><path d="${band(x, y)}"/>`).join("")}</g>
  <g data-part="coin"><path class="gap" d="${band(12, 9.5)}"/><path d="${band(12, 9.5)}"/><ellipse cx="24" cy="9.5" rx="12" ry="3.5"/>
    <ellipse class="ko" cx="24" cy="9.5" rx="7.5" ry="1.8"/></g>`,
  line: `
  <g data-part="stack">${[[12, 36.5], [13, 29], [12, 21.5], [12.6, 14]].map(([x, y]) => `<path class="s" d="${tall(x, y)}"/>`).join("")}</g>
  <g data-part="coin"><path class="s" d="${band(12, 9.5)}"/><ellipse class="s lt" cx="24" cy="9.5" rx="12" ry="3.5"/></g>`,
  parts: { stack: null, coin: null },
  motion: [
    { verb: "slide", sfx: "coin", part: "coin", by: [0, -5], hold: 160, material: "switch" },
    { verb: "press", part: "stack", depth: 0.8, delay: 250, ding: 2349 },
  ],
  pen: { 0: [31.4, 5.6], 5: [37.4, 5.6] },
};
