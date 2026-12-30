import { solid } from "./kit.js";
const C = { base: "#F277AE", shade: "#CC4F88", light: "#FFE3F0", glass: "#BFE8FF", glint: "#FFFFFF" };
// A standing oval mirror: pink frame held in a cradle on a round foot. It tips on its side pivots
// and two streaks of light flash across the glass.
const CRADLE = "M5 19 A2.5 2.5 0 0 1 10 19 C10 29 16 35 24 35 C32 35 38 29 38 19 A2.5 2.5 0 0 1 43 19 C43 30.5 36 38.6 26.5 39.8 V41 H21.5 V39.8 C12 38.6 5 30.5 5 19 Z";
const FOOT = "M16.5 39 H31.5 A3 3 0 0 1 34.5 42 V42.5 A1.5 1.5 0 0 1 33 44 H15 A1.5 1.5 0 0 1 13.5 42.5 V42 A3 3 0 0 1 16.5 39 Z";
const oval = (rx, ry) => `M${24 - rx} 19 A${rx} ${ry} 0 0 1 ${24 + rx} 19 A${rx} ${ry} 0 0 1 ${24 - rx} 19 Z`;
const FRAME = oval(14, 15.5), GLASS = oval(9.5, 11);
const GLINT = "M17.5 22.5 L26 10.5 H30 L19.5 25.5 Z M22.5 27 L31.5 14.5 L32.4 18 L25.5 27.8 Z";
export default {
  name: "mirror", label: "Mirror", group: "Home & furniture", story: "Mirror tips, light flashes across the glass", color: C.base, accent: C.glass, glowColor: C.glint,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path d="${CRADLE}" fill="${C.shade}"/>${solid(FOOT, C, 0)}
  <g data-part="mirror">${solid(FRAME, C, 1.2)}<path d="${GLASS}" fill="${C.glass}"/>
    <path class="hl" d="M17.8 18 C18 15 19.3 12.8 21.3 11.5" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/>
    <path data-part="glint" d="${GLINT}" fill="${C.glint}" opacity="0"/></g>
</svg>`,
  glyph: `
  <path d="${CRADLE}"/><path d="${FOOT}"/>
  <g data-part="mirror"><path class="gap" d="${FRAME}"/><path d="${FRAME}"/><path class="ko" d="${GLASS}"/><path d="M19 19.5 L24 12.5 A1.3 1.3 0 0 1 26.1 14 L21.1 21 A1.3 1.3 0 0 1 19 19.5 Z M22.4 24 L27.4 17 A1.3 1.3 0 0 1 29.5 18.5 L24.5 25.5 A1.3 1.3 0 0 1 22.4 24 Z"/>
    <path data-part="glint" d="${GLINT}" opacity="0"/></g>`,
  line: `
  <path class="s" d="${CRADLE}"/><path class="s" d="${FOOT}"/>
  <g data-part="mirror"><path class="s" d="${FRAME}"/><path class="s ac" d="${GLASS}"/><path d="M20 20 L25 13 M23.5 24.5 L28.5 17.5"/>
    <path data-part="glint" class="lit" d="${GLINT}" opacity="0"/></g>`,
  parts: { mirror: null, glint: "mirror" },
  motion: [
    { verb: "open", part: "mirror", hinge: [24, 19], mode: "fold", axis: "y", fold: 0.84, hold: 420, sfx: "none" },
    { verb: "light", glow: "glint", hold: 260, tone: "none", delay: 200, sfx: "sparkle" },
  ],
  pen: { 0: "M40.72 17.82 L39.81 24.05 Q39.6 25.53 39.07 26.93 Q38.53 28.33 37.77 29.62 L37.72 29.71 Q36.97 30.98 36 32.1 L35.97 32.12 Q35.02 33.21 33.89 34.1 Q32.75 35 31.46 35.66 Q30.18 36.32 28.79 36.74 L24 38.19 L19.21 36.74 Q17.82 36.32 16.54 35.66 Q15.25 35 14.12 34.1 Q12.98 33.21 12.03 32.12 L12 32.1 Q11.03 30.98 10.28 29.71 L10.23 29.62 Q9.47 28.33 8.93 26.93 Q8.4 25.53 8.19 24.05 L7.28 17.82", 1: "M33.2 41.53 L14.8 41.53", 2: [33.8, 6.6] },
};
