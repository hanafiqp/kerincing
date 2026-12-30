import { solid, gloss } from "./kit.js";
const C = { base: "#C2255C", shade: "#8F1440", light: "#FFD3E1", glass: "#EEF6FB", glassShade: "#BCD2DF" };
// Wine glass: tulip bowl half full of red wine, a stem and a round foot. It rocks on its foot and clinks.
const BOWL = "M14 5 H34 C35 8.5 35.6 12 35.6 15 C35.6 21.5 31 26 24 27 C17 26 12.4 21.5 12.4 15 C12.4 12 13 8.5 14 5 Z";
const WINE = "M12.4 15 H35.6 C35.6 21.5 31 26 24 27 C17 26 12.4 21.5 12.4 15 Z";
const STEM = `x="22" y="25" width="4" height="15" rx="1"`;
const FOOT = "M14 41 C14 39.2 18 38.4 24 38.4 C30 38.4 34 39.2 34 41 A2 2 0 0 1 32 43 H16 A2 2 0 0 1 14 41 Z";
// Four-point glint at the rim.
const GLINT = "M39 4 Q39.6 7.4 43 8 Q39.6 8.6 39 12 Q38.4 8.6 35 8 Q38.4 7.4 39 4 Z";
export default {
  name: "wine-glass", label: "Wine glass", group: "Restaurant & bar", story: "Glass rocks, clinks and glints", color: C.base,
  body: "glass", size: 0.8,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="glass">
    ${solid(FOOT, { base: C.glass, shade: C.glassShade }, 1.2)}
    <rect ${STEM} fill="${C.glass}"/><rect class="sh" x="24.5" y="27" width="1.5" height="12" fill="${C.glassShade}"/>
    ${solid(BOWL, { base: C.glass, shade: C.glassShade }, 1.2)}
    <path d="${WINE}" fill="${C.base}"/>
    <path class="sh" d="M14 21 C16 24.5 19.5 26.3 24 27 C28.5 26.3 32 24.5 34 21 C31 24 28 25 24 25 C20 25 17 24 14 21 Z" fill="${C.shade}"/>
    <rect class="hl" x="15.5" y="7" width="1.8" height="6" rx=".9" fill="#fff" opacity=".8"/>
    <path data-part="glint" d="${GLINT}" fill="#FFE08A" opacity="0"/></g>
</svg>`,
  glyph: `
  <g data-part="glass">
    <path d="${FOOT}"/><rect ${STEM}/>
    <path d="${BOWL}"/><path class="ko" d="M16.2 8 H31.8 C32.5 10.5 32.8 12.5 32.8 15 H15.2 C15.2 12.5 15.5 10.5 16.2 8 Z"/>
    <path data-part="glint" class="lit" d="${GLINT}" opacity="0"/></g>`,
  line: `
  <g data-part="glass">
    <rect class="s lt" ${STEM}/>
    <path class="s lt" d="${FOOT}"/>
    <path class="s lt" d="${BOWL}"/>
    <path class="s" d="${WINE}"/>
    <path data-part="glint" class="lit" d="${GLINT}" opacity="0"/></g>`,
  parts: { glass: null, glint: "glass" },
  motion: [
    { verb: "ring", part: "glass", pivot: [24, 43], amp: 6, cycles: 2, tone: "bell", pitch: 2637 },
    { verb: "light", glow: "glint", hold: 250, tone: "none", delay: 120 },
  ],
  pen: { 0: "M24 26.3 L24 38.7", 1: "M15.33 41.33 L19.66 41.01 Q24 40.7 28.34 41.01 L32.67 41.33", 2: [12.2, 5.9] },
};
