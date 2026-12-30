import { solid } from "./kit.js";
const C = { base: "#9B6BFF", shade: "#7244D1", light: "#EFE6FF", home: "#FFC93C", homeShade: "#D99A1A" };
// The pages of a site as a tree: the home page on top, two pages under it.
const box = (x, y, w, h, r) => `M${x + r} ${y} H${x + w - r} A${r} ${r} 0 0 1 ${x + w} ${y + r} V${y + h - r} A${r} ${r} 0 0 1 ${x + w - r} ${y + h} H${x + r} A${r} ${r} 0 0 1 ${x} ${y + h - r} V${y + r} A${r} ${r} 0 0 1 ${x + r} ${y} Z`;
const HOME = box(14.5, 5, 19, 14, 3.5);
const KIDS = [["k1", 4], ["k2", 27]].map(([n, x]) => [n, box(x, 30, 17, 13, 3.5)]);
const WIRES = "M24 19 V24.5 M12.5 30 V26.5 A2 2 0 0 1 14.5 24.5 H33.5 A2 2 0 0 1 35.5 26.5 V30";
const BARS = "M22.6 18 H25.4 V23.1 H33.5 A3.4 3.4 0 0 1 36.9 26.5 V31 H34.1 V26.5 A.6 .6 0 0 0 33.5 25.9 H14.5 A.6 .6 0 0 0 13.9 26.5 V31 H11.1 V26.5 A3.4 3.4 0 0 1 14.5 23.1 H22.6 Z";
export default {
  name: "sitemap", label: "Sitemap", group: "Browser & web", story: "Home page pops, pages follow below", color: C.base, accent: C.home,
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path d="${BARS}" fill="${C.shade}"/>
  <g data-part="home">${solid(HOME, { base: C.home, shade: C.homeShade }, 1.6)}<rect class="dt" x="19" y="10.7" width="10" height="2.6" rx="1.3" fill="#fff" opacity=".8"/></g>
  ${KIDS.map(([n, d]) => `<g data-part="${n}">${solid(d, C, 1.6)}</g>`).join("")}
</svg>`,
  glyph: `
  <path d="${BARS}"/><g data-part="home"><path class="t2" d="${HOME}"/><rect class="ko dt" x="19" y="10.6" width="10" height="2.8" rx="1.4"/></g>
  ${KIDS.map(([n, d]) => `<g data-part="${n}"><path d="${d}"/></g>`).join("")}`,
  line: `
  <path d="${WIRES}"/><g data-part="home"><path class="s ac" d="${HOME}"/></g>
  ${KIDS.map(([n, d]) => `<g data-part="${n}"><path class="s" d="${d}"/></g>`).join("")}`,
  parts: { home: null, k1: null, k2: null },
  glass: { front: ["home"], back: ["k1", "k2"] },
  motion: [
    { verb: "pop", part: "home", scale: 1.14, sfx: "split" },
    { verb: "pop", part: "k1", scale: 1.16, delay: 240, tone: "none", sfx: "none" },
    { verb: "pop", part: "k2", scale: 1.16, delay: 400, tone: "none", sfx: "none" },
  ],
  pen: { 1: [16.4, 6.2], 2: [13.4, 6.2] },
};
