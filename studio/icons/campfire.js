const C = { base: "#FF7A1A", shade: "#E0560A", light: "#FFE2B8", hot: "#FFD84D", core: "#FFF6D6", log: "#B9784A", logShade: "#8E5530" };
// Flame with a small tongue on the left; its foot hides behind the logs.
const FLAME = "M24 5 C26 10 33 14 34 24 C35 31 30 37 24 37 C18 37 13 32 14 25 C14.5 21 16.5 18.5 18.5 16.5 C18.5 20 19.5 22 21.5 23 C20 17 21 10 24 5 Z";
const INNER = "M24 17 C26 21 29.5 24 29.5 29 A5.5 5.5 0 0 1 18.5 29 C18.5 25 22 21 24 17 Z";
const CORE = "M24 21.5 C25.5 24 27 26 27 29 A3 3 0 0 1 21 29 C21 26 22.5 24 24 21.5 Z";
// Two crossed logs.
const log = (a) => `x="7" y="37.5" width="34" height="5" rx="2.5" transform="rotate(${a} 24 40)"`;
// Sparks fly out either side, mirrored round the flame's middle (x 24).
const RAYS = "M9 21 L12.2 22.6 M39 21 L35.8 22.6 M11.5 11 L14 13.5 M36.5 11 L34 13.5";
const bar = (x1, y1, x2, y2, w = 2.2) => { const L = Math.hypot(x2 - x1, y2 - y1), r = w / 2, nx = (-(y2 - y1) / L) * r, ny = ((x2 - x1) / L) * r, f = (v) => +v.toFixed(2);
  return `<path d="M${f(x1 + nx)} ${f(y1 + ny)} L${f(x2 + nx)} ${f(y2 + ny)} A${r} ${r} 0 0 0 ${f(x2 - nx)} ${f(y2 - ny)} L${f(x1 - nx)} ${f(y1 - ny)} A${r} ${r} 0 0 0 ${f(x1 + nx)} ${f(y1 + ny)} Z"/>`; };
export default {
  name: "campfire", label: "Campfire", group: "Weather & nature", story: "Flames dance and crackle bright", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path data-part="rays" d="${RAYS}" fill="none" stroke="${C.hot}" stroke-width="2.2" stroke-linecap="round" opacity="0"/>
  <g data-part="flame">
    <path d="${FLAME}" fill="${C.base}"/>
    <path d="${INNER}" fill="${C.hot}"/>
    <path data-part="core" d="${CORE}" fill="${C.core}" opacity="0"/></g>
  <rect ${log(-12)} fill="${C.logShade}"/>
  <rect ${log(12)} fill="${C.log}"/>
  <circle class="dt" cx="8.6" cy="36.6" r="1.4" fill="${C.light}"/><circle class="dt" cx="39.4" cy="36.6" r="1.4" fill="${C.light}"/>
</svg>`,
  glyph: `
  <g data-part="rays" opacity="0">${bar(9, 21, 12.2, 22.6)}${bar(39, 21, 35.8, 22.6)}${bar(11.5, 11, 14, 13.5)}${bar(36.5, 11, 34, 13.5)}</g>
  <g data-part="flame"><path d="${FLAME}"/><path data-part="core" class="lit" d="${INNER}" opacity="0"/></g>
  <rect class="gap" ${log(-12)}/><rect ${log(-12)}/><rect class="gap" ${log(12)}/><rect ${log(12)}/>`,
  line: `
  <path data-part="rays" d="${RAYS}" opacity="0"/>
  <g data-part="flame"><path class="s" d="${FLAME}"/><path data-part="core" class="s lt" d="${INNER}" opacity="0"/></g>
  <rect class="s lt" ${log(-12)}/><rect class="s lt" ${log(12)}/>`,
  parts: { rays: null, flame: null, core: "flame" },
  motion: [
    { verb: "light", sfx: "fire", glow: "core", rays: "rays", flicker: true, hold: 800, tone: "none" },
    { verb: "ring", part: "flame", pivot: [24, 37], style: "rattle", amp: 3, tone: "none" },
  ],
  pen: { 1: [8, 6.7], 3: "M39.7 40 L8.3 40", 4: "M39.7 40 L8.3 40" },
};
