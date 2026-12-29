import { solid, gloss } from "./kit.js";
const C = { base: "#EC4899", shade: "#BE2A73", light: "#FFE0F0", star: "#FFC94D", starShade: "#D99A1A" };
// Stamp card: a name strip on top and four stamp spots; three are stamped, the last one lights up and pops.
const CARD = "M8 10 H40 A4 4 0 0 1 44 14 V34 A4 4 0 0 1 40 38 H8 A4 4 0 0 1 4 34 V14 A4 4 0 0 1 8 10 Z";
const XS = [10.5, 19.5, 28.5, 37.5];
const CY = 28;
const star = (cx, cy, r = 2.4) => {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5, rr = i % 2 ? r * 0.45 : r;
    pts.push(`${(cx + rr * Math.cos(a)).toFixed(2)} ${(cy + rr * Math.sin(a)).toFixed(2)}`);
  }
  return `M${pts.join(" L")} Z`;
};
const spot = (cx) => `M${cx - 3} ${CY} A3 3 0 1 0 ${cx + 3} ${CY} A3 3 0 1 0 ${cx - 3} ${CY} Z`;
export default {
  name: "loyalty-card", label: "Loyalty card", group: "Shopping", story: "Last stamp lights up, card complete", color: C.base, accent: C.star,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(CARD, C, 1.6)}
  <rect x="9" y="15" width="16" height="4" rx="2" fill="${C.light}"/>
  <rect class="dt" x="28" y="15.6" width="8" height="2.8" rx="1.4" fill="${C.light}" opacity=".6"/>
  ${XS.slice(0, 3).map((x) => `<path d="${spot(x)}" fill="${C.star}"/><path class="dt" d="${star(x, CY)}" fill="${C.starShade}"/>`).join("")}
  <g data-part="spot4"><path d="${spot(XS[3])}" fill="${C.light}"/>
    <g data-part="stamp4" opacity="0"><path d="${spot(XS[3])}" fill="${C.star}"/><path d="${star(XS[3], CY)}" fill="#fff"/></g></g>
  ${gloss(9, 12.5, 12)}
</svg>`,
  glyph: `
  <path d="${CARD}"/>
  <rect class="ko" x="9" y="15" width="16" height="4" rx="2"/>
  <path class="ko" d="${XS.slice(0, 3).map(spot).join(" ")}"/>
  <path class="dt" d="${XS.slice(0, 3).map((x) => star(x, CY, 2.2)).join(" ")}"/>
  <g data-part="spot4"><path class="ko" d="${spot(XS[3])}"/>
    <g data-part="stamp4" opacity="0"><path class="lit" d="${spot(XS[3])}"/><path d="${star(XS[3], CY, 2.2)}"/></g></g>`,
  line: `
  <path class="s" d="${CARD}"/>
  <path d="M10.5 17 H23.5"/>
  ${XS.slice(0, 3).map((x) => `<path class="s ac" d="${spot(x)}"/>`).join("")}
  <g data-part="spot4"><path class="s lt" d="${spot(XS[3])}"/>
    <g data-part="stamp4" opacity="0"><path class="s ac" d="${spot(XS[3])}"/></g></g>`,
  parts: { spot4: null, stamp4: "spot4" },
  motion: [
    { verb: "light", sfx: "success", glow: "stamp4", hold: 700, tone: "none" },
    { verb: "pop", sfx: "none", part: "spot4", scale: 1.45, delay: 60 },
  ],
};
