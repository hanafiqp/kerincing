import { solid } from "./kit.js";
const C = { base: "#16B3A6", shade: "#0E877D", light: "#BDF0E9", flame: "#FF9F1C", hot: "#FFD84D", dish: "#0E877D", dishShade: "#0A665E" };
const FLAME = "M24 4.5 C27 8 28 10 28 11.5 A4 4 0 0 1 20 11.5 C20 10 21 8 24 4.5 Z";
const CANDLE = "M18 19 H30 A1.5 1.5 0 0 1 31.5 20.5 V38 H16.5 V20.5 A1.5 1.5 0 0 1 18 19 Z";
const DISH = "M9 36 H39 A3 3 0 0 1 42 39 A3 3 0 0 1 39 42 H9 A3 3 0 0 1 6 39 A3 3 0 0 1 9 36 Z";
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
  parts: { rays: null, flameHot: null },
  motion: [{ verb: "light", glow: "flameHot", rays: "rays", flicker: true, hold: 800, tone: "none" }],
};
