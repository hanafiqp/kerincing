import { solid, gloss } from "./kit.js";
const C = { base: "#EC4899", shade: "#BE2A73", light: "#FFE0F0", star: "#FFC94D", starShade: "#D99A1A" };
// Stamp card: a name strip on top and three stamp spots; two are stamped, the last one lights up and pops.
const CARD = "M8 10 H40 A4 4 0 0 1 44 14 V34 A4 4 0 0 1 40 38 H8 A4 4 0 0 1 4 34 V14 A4 4 0 0 1 8 10 Z";
const XS = [13, 24, 35];
const CY = 28;
const star = (cx, cy, r = 3) => {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5, rr = i % 2 ? r * 0.45 : r;
    pts.push(`${(cx + rr * Math.cos(a)).toFixed(2)} ${(cy + rr * Math.sin(a)).toFixed(2)}`);
  }
  return `M${pts.join(" L")} Z`;
};
const spot = (cx) => `M${cx - 4} ${CY} A4 4 0 1 0 ${cx + 4} ${CY} A4 4 0 1 0 ${cx - 4} ${CY} Z`;
export default {
  name: "loyalty-card", label: "Loyalty card", group: "Shopping", story: "Last stamp lights up, card complete", color: C.base, accent: C.star,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(CARD, C, 1.6)}
  <rect x="9" y="15" width="16" height="4" rx="2" fill="${C.light}"/>
  <rect class="dt" x="28" y="15.6" width="8" height="2.8" rx="1.4" fill="${C.light}" opacity=".6"/>
  ${XS.slice(0, 2).map((x) => `<path d="${spot(x)}" fill="${C.star}"/><path class="dt" d="${star(x, CY)}" fill="${C.starShade}"/>`).join("")}
  <g data-part="spot3"><path d="${spot(XS[2])}" fill="${C.light}"/>
    <g data-part="stamp3" opacity="0"><path d="${spot(XS[2])}" fill="${C.star}"/><path d="${star(XS[2], CY)}" fill="#fff"/></g></g>
  ${gloss(9, 12.5, 12)}
</svg>`,
  glyph: `
  <path d="${CARD}"/>
  <rect class="ko" x="9" y="15" width="16" height="4" rx="2"/>
  <path class="ko" d="${XS.slice(0, 2).map(spot).join(" ")}"/>
  <path d="${XS.slice(0, 2).map((x) => star(x, CY, 3)).join(" ")}"/>
  <g data-part="spot3"><path class="ko" d="${spot(XS[2])}"/>
    <g data-part="stamp3" opacity="0"><path class="lit" d="${spot(XS[2])}"/><path d="${star(XS[2], CY, 2.8)}"/></g></g>`,
  line: `
  <path class="s" d="${CARD}"/>
  <path d="M10.5 17 H23.5"/>
  ${XS.slice(0, 2).map((x) => `<path class="s ac" d="${spot(x)}"/>`).join("")}
  <g data-part="spot3"><path class="s lt" d="${spot(XS[2])}"/>
    <g data-part="stamp3" opacity="0"><path class="s ac" d="${spot(XS[2])}"/></g></g>`,
  parts: { spot3: null, stamp3: "spot3" },
  motion: [
    { verb: "light", sfx: "success", glow: "stamp3", hold: 700, tone: "none" },
    { verb: "pop", sfx: "none", part: "spot3", scale: 1.35, delay: 60 },
  ],
  pen: { 0: [39.8, 7.4] },
};
