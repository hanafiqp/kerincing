import { solid, gloss } from "./kit.js";
const C = { base: "#FF7AB8", shade: "#D9518F", light: "#FFE0EE" };
const D = { base: "#F2B36A", shade: "#C98940" }; // dough
// Ring = outer circle one way round, hole the other way round, so the hole stays open in every style.
const ring = (r, h) => `M${24 - r} 24 A${r} ${r} 0 1 0 ${24 + r} 24 A${r} ${r} 0 1 0 ${24 - r} 24 Z M${24 - h} 24 A${h} ${h} 0 1 1 ${24 + h} 24 A${h} ${h} 0 1 1 ${24 - h} 24 Z`;
// Icing with an uneven wavy edge (5 and 3 waves mixed), so the spin shows even without sprinkles.
const icing = (h) => {
  const pts = Array.from({ length: 72 }, (_, i) => {
    const t = (i / 72) * Math.PI * 2, r = 14 + 1.3 * Math.sin(5 * t) + 0.8 * Math.sin(3 * t + 1);
    return `${+(24 + r * Math.cos(t)).toFixed(2)} ${+(24 + r * Math.sin(t)).toFixed(2)}`;
  });
  return `M${pts.join(" L")} Z M${24 - h} 24 A${h} ${h} 0 1 0 ${24 + h} 24 A${h} ${h} 0 1 0 ${24 - h} 24 Z`;
};
const DOUGH = ring(19, 6);
const SPRINKLES = [[17, 15, 30, "#FFD23A"], [31, 16, -40, "#5BC0FF"], [34, 27, 70, "#7CD67C"], [27, 34, 10, "#FFD23A"], [15, 30, -60, "#5BC0FF"], [12.5, 21, 80, "#FFFFFF"]];
const spr = ([x, y, a]) => `x="${x - 1.8}" y="${y - 0.8}" width="3.6" height="1.6" rx=".8" transform="rotate(${a} ${x} ${y})"`;
export default {
  name: "donut", label: "Donut", group: "Food", story: "Icing spins round, sprinkles whirl", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(DOUGH, D, 1.6)}
  <g data-part="icing"><path d="${icing(7.5)}" fill="${C.base}"/>
    ${SPRINKLES.map((s) => `<rect class="dt" ${spr(s)} fill="${s[3]}"/>`).join("")}
    <path class="hl" d="M14 19 A11 11 0 0 1 19 13.5" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2" stroke-linecap="round"/></g>
</svg>`,
  glyph: `
  <path d="${DOUGH}"/>
  <g data-part="icing"><path class="gap" d="${icing(6)}"/><path d="${icing(6)}"/>
    ${SPRINKLES.slice(0, 5).map((s) => `<rect class="ko dt" ${spr(s)}/>`).join("")}</g>`,
  line: `
  <path class="s lt" d="${DOUGH}"/>
  <g data-part="icing"><path class="s" d="${icing(6)}"/>
    <path class="dt" d="M16 14.5 l2.4 1.6 M30 15 l2 -2 M27 33 l2.6 .6"/></g>`,
  parts: { icing: null },
  motion: [{ verb: "spin", part: "icing", pivot: [24, 24], turns: 1, duration: 950, sound: "whoosh" }],
  pen: { 0: [104.5, 6.5, "M43 24 A19 19 0 1 1 5 24 A19 19 0 1 1 43 24 Z"] },
};
