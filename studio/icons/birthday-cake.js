import { solid, gloss } from "./kit.js";
const C = { base: "#FF7FB3", shade: "#D9548C", light: "#FFE3EF", cream: "#FFF4E2", candle: "#5BB8FF", flame: "#FF9F1C", hot: "#FFE36B" };
const P = { base: "#C3CEDF", shade: "#94A1B6" };
const PLATE = "M8 38.5 H40 A2.5 2.5 0 0 1 40 43.5 H8 A2.5 2.5 0 0 1 8 38.5 Z";
const CAKE = "M12 22 H36 A3 3 0 0 1 39 25 V39 H9 V25 A3 3 0 0 1 12 22 Z";
// Frosting covers the top and drips down in six round drops.
const FROST = "M9 25 A3 3 0 0 1 12 22 H36 A3 3 0 0 1 39 25 V27" + " a2.5 2.5 0 0 1 -5 0".repeat(6) + " Z";
// Line layer: three big drips instead of six, less outline ink in fun.
const FROST_L = "M9 25 A3 3 0 0 1 12 22 H36 A3 3 0 0 1 39 25 V27" + " a5 4 0 0 1 -10 0".repeat(3) + " Z";
const XS = [14.5, 24, 33.5];
// Line layer: no separate plate (the cake stands taller instead) and candles reach up into their flames.
const CAKE_L = "M12 22 H36 A3 3 0 0 1 39 25 V40.5 A2.5 2.5 0 0 1 36.5 43 H11.5 A2.5 2.5 0 0 1 9 40.5 V25 A3 3 0 0 1 12 22 Z";
const candleL = (cx) => `x="${cx - 2.2}" y="11.5" width="4.4" height="12" rx="1.2"`;
const candle = (cx) => `x="${cx - 2.2}" y="15.5" width="4.4" height="8" rx="1.2"`;
const flame = (cx, s = 1) => {
  const t = 9.5 - 5 * s, w = 3 * s;
  return `M${cx} ${t} C${cx + w * 0.9} ${9.5 - 2 * s} ${cx + w} ${9.5 - s * 0.4} ${cx + w} 9.5 A${w} ${w} 0 0 1 ${cx - w} 9.5 C${cx - w} ${9.5 - s * 0.4} ${cx - w * 0.9} ${9.5 - 2 * s} ${cx} ${t} Z`;
};
// A filled bar with round ends (the glyph layer has no strokes).
const bar = (x1, y1, x2, y2, w = 2.2) => { const L = Math.hypot(x2 - x1, y2 - y1), r = w / 2, nx = (-(y2 - y1) / L) * r, ny = ((x2 - x1) / L) * r, f = (v) => +v.toFixed(2);
  return `<path d="M${f(x1 + nx)} ${f(y1 + ny)} L${f(x2 + nx)} ${f(y2 + ny)} A${r} ${r} 0 0 0 ${f(x2 - nx)} ${f(y2 - ny)} L${f(x1 - nx)} ${f(y1 - ny)} A${r} ${r} 0 0 0 ${f(x1 + nx)} ${f(y1 + ny)} Z"/>`; };
// Rays, mirrored round the middle so they grow out from the candles.
const RAYS = [[4.5, 9, 8, 10.5], [43.5, 9, 40, 10.5], [7, 3.5, 9.5, 5.5], [41, 3.5, 38.5, 5.5]];
export default {
  name: "birthday-cake", label: "Birthday cake", group: "Celebration", story: "Candles flicker on, the cake glows", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="rays" opacity="0" fill="none" stroke="#FFB52E" stroke-width="2.2" stroke-linecap="round">
    ${RAYS.map(([a, b, c, d]) => `<path d="M${a} ${b} L${c} ${d}"/>`).join("")}</g>
  ${XS.map((x) => `<rect ${candle(x)} fill="${C.candle}"/><rect class="dt" x="${x - 2.2}" y="18" width="4.4" height="1.4" fill="#fff" opacity=".6"/>
  <rect class="dt" x="${x - 0.6}" y="12" width="1.2" height="3.5" rx=".6" fill="#5A4636"/><path d="${flame(x)}" fill="${C.flame}"/>`).join("")}
  <g data-part="flames" opacity="0">${XS.map((x) => `<path d="${flame(x)}" fill="${C.hot}"/>`).join("")}</g>
  ${solid(PLATE, P, 1.2)}
  ${solid(CAKE, C, 1.2)}
  <path d="${FROST}" fill="${C.cream}"/>
  <circle class="dt" cx="15" cy="33.5" r="1.3" fill="${C.light}"/><circle class="dt" cx="24" cy="35" r="1.3" fill="${C.light}"/><circle class="dt" cx="33" cy="33.5" r="1.3" fill="${C.light}"/>
  ${gloss(13, 23.5, 7)}
</svg>`,
  glyph: `
  <g data-part="rays" opacity="0">${RAYS.map(([a, b, c, d]) => bar(a, b, c, d)).join("")}</g>
  ${XS.map((x) => `<path d="${flame(x)}"/>`).join("")}
  <g data-part="flames" opacity="0">${XS.map((x) => `<path class="lit" d="${flame(x, 0.55)}"/>`).join("")}</g>
  <path d="${PLATE}"/>
  <path class="gap" d="${CAKE}"/><path d="${CAKE}"/>
  <path class="gap" d="${FROST}"/><path d="${FROST}"/>
  ${XS.map((x) => `<rect ${candle(x)}/>`).join("")}
  <circle class="ko dt" cx="15" cy="33.5" r="1.4"/><circle class="ko dt" cx="24" cy="35" r="1.4"/><circle class="ko dt" cx="33" cy="33.5" r="1.4"/>`,
  line: `
  <g data-part="rays" opacity="0"><path d="${RAYS.map(([a, b, c, d]) => `M${a} ${b} L${c} ${d}`).join(" ")}"/></g>
  ${XS.map((x) => `<rect class="s" ${candleL(x)}/><path class="s lt" d="${flame(x)}"/>`).join("")}
  <g data-part="flames" opacity="0">${XS.map((x) => `<path class="lit" d="${flame(x, 0.55)}"/>`).join("")}</g>
  <path class="s" d="${CAKE_L}"/>
  <path class="s lt" d="${FROST_L}"/>
`,
  parts: { rays: null, flames: null },
  motion: [{ verb: "light", sfx: "music", glow: "flames", rays: "rays", flicker: true, hold: 800, tone: "none" }],
  pen: { 1: "M14.5 12.8 L14.5 22.2", 3: "M24 12.8 L24 22.2", 5: "M33.5 12.8 L33.5 22.2", 10: [35.6, 6.9], 11: "M37.7 26.43 L33.65 26.43 L24.35 26.43 L23.65 26.43 L14.35 26.43 L10.3 26.43" },
};
