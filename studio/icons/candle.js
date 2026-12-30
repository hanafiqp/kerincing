import { solid } from "./kit.js";
const C = { base: "#16B3A6", shade: "#0E877D", light: "#BDF0E9", flame: "#FF9F1C", hot: "#FFD84D", dish: "#0E877D", dishShade: "#0A665E" };
const FLAME = "M24 4.5 C27 8 28 10 28 11.5 A4 4 0 0 1 20 11.5 C20 10 21 8 24 4.5 Z";
const CANDLE = "M18 19 H30 A1.5 1.5 0 0 1 31.5 20.5 V38 H16.5 V20.5 A1.5 1.5 0 0 1 18 19 Z";
const DISH = "M9 36 H39 A3 3 0 0 1 42 39 A3 3 0 0 1 39 42 H9 A3 3 0 0 1 6 39 A3 3 0 0 1 9 36 Z";
// Line layer (fun): wider candle and a taller dish, so color outweighs outline.
const CANDLE_L = "M16.5 17.5 H31.5 A2.5 2.5 0 0 1 34 20 V38 H14 V20 A2.5 2.5 0 0 1 16.5 17.5 Z";
const DISH_L = "M9.5 35 H38.5 A3.5 3.5 0 0 1 42 38.5 A3.5 3.5 0 0 1 38.5 42 H9.5 A3.5 3.5 0 0 1 6 38.5 A3.5 3.5 0 0 1 9.5 35 Z";
// A filled bar with round ends (the glyph layer has no strokes).
const bar = (x1, y1, x2, y2, w = 2.2) => { const L = Math.hypot(x2 - x1, y2 - y1), r = w / 2, nx = (-(y2 - y1) / L) * r, ny = ((x2 - x1) / L) * r, f = (v) => +v.toFixed(2);
  return `<path d="M${f(x1 + nx)} ${f(y1 + ny)} L${f(x2 + nx)} ${f(y2 + ny)} A${r} ${r} 0 0 0 ${f(x2 - nx)} ${f(y2 - ny)} L${f(x1 - nx)} ${f(y1 - ny)} A${r} ${r} 0 0 0 ${f(x1 + nx)} ${f(y1 + ny)} Z"/>`; };
export default {
  name: "candle", label: "Candle", group: "Leisure", story: "Flame flickers bright, glow spreads", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="rays" opacity="0" fill="none" stroke="#FFB52E" stroke-width="2.2" stroke-linecap="round">
    <path d="M13 11.5 H16.5"/><path d="M31.5 11.5 H35"/><path d="M16 4.5 L18 6.5"/><path d="M32 4.5 L30 6.5"/></g>
  <rect class="dt" x="23.2" y="14.5" width="1.6" height="5" rx=".8" fill="#5A4636"/>
  <path d="${FLAME}" fill="${C.flame}"/>
  <g data-part="flameHot" opacity="0">
    <path d="${FLAME}" fill="${C.hot}"/>
    <path class="dt" d="M24 9 C25.5 10.8 26 12 26 12.6 A2 2 0 0 1 22 12.6 C22 12 22.5 10.8 24 9 Z" fill="#FFF6D6"/></g>
  <path d="${CANDLE}" fill="${C.base}"/>
  <path class="dt" d="M16.5 20.5 A1.5 1.5 0 0 1 18 19 H30 A1.5 1.5 0 0 1 31.5 20.5 V22 H27 V25.5 A1.25 1.25 0 0 1 24.5 25.5 V22 H16.5 Z" fill="${C.light}"/>
  <rect class="sh" x="28" y="22" width="3.5" height="15" fill="${C.shade}" opacity=".5"/>
  <rect class="hl" x="19" y="27" width="1.8" height="9" rx=".9" fill="#fff" opacity=".35"/>
  ${solid(DISH, { base: C.dish, shade: C.dishShade }, 1.5)}
</svg>`,
  glyph: `
  <g data-part="rays" opacity="0">${bar(13, 11.5, 16.5, 11.5)}${bar(31.5, 11.5, 35, 11.5)}${bar(16, 4.5, 18, 6.5)}${bar(32, 4.5, 30, 6.5)}</g>
  <rect class="dt" x="23" y="14.5" width="2" height="5" rx="1"/>
  <path d="${FLAME}"/>
  <g data-part="flameHot" opacity="0"><path class="lit" d="M24 8.5 C25.7 10.5 26.2 11.8 26.2 12.5 A2.2 2.2 0 0 1 21.8 12.5 C21.8 11.8 22.3 10.5 24 8.5 Z"/></g>
  <path d="${CANDLE}"/><rect class="ko dt" x="19" y="24" width="2" height="9" rx="1"/>
  <path class="gap" d="${DISH}"/><path d="${DISH}"/>`,
  line: `
  <g data-part="rays" opacity="0"><path d="M13 11.5 H16.5 M31.5 11.5 H35 M16 4.5 L18 6.5 M32 4.5 L30 6.5"/></g>
  <path d="M24 15.5 V17.5"/>
  <path class="s lt" d="${FLAME}"/>
  <g data-part="flameHot" opacity="0"><path class="lit" d="M24 9 C25.5 10.8 26 12 26 12.6 A2 2 0 0 1 22 12.6 C22 12 22.5 10.8 24 9 Z"/></g>
  <path class="s" d="${CANDLE_L}"/>
  <path class="s" d="${DISH_L}"/>`,
  parts: { rays: null, flameHot: null },
  motion: [{ verb: "light", sfx: "fire", glow: "flameHot", rays: "rays", flicker: true, hold: 800, tone: "none" }],
  pen: { 4: [20.6, 5.9], 5: "M40.7 38.5 L7.3 38.5" },
};
