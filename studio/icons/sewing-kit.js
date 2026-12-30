import { solid, gloss } from "./kit.js";
const C = { base: "#FF6B6B", shade: "#E03E3E", light: "#FFE3E3", spool: "#F5D7A8", spoolShade: "#D9B07A", needle: "#8C99A6" };
// Sewing kit: a spool of thread with a needle stuck in it; the needle pulls out a stitch and goes back in.
const TOP = "M10 7 H28 A3 3 0 0 1 31 10 V12.5 H7 V10 A3 3 0 0 1 10 7 Z";
const CORE = "M10 12.5 H28 V37 H10 Z";
const BOT = "M7 37 H31 V39.5 A3 3 0 0 1 28 42.5 H10 A3 3 0 0 1 7 39.5 Z";
// Needle from its tip (in the thread) up to its eye, with the loose thread end hanging from the eye.
const NEEDLE_L = "M21 28 L39.5 9.5";
const TAIL = "M39.5 9.5 C44 14 36.5 19 40.5 25";
const bar = (x1, y1, x2, y2, w = 2.2) => { const L = Math.hypot(x2 - x1, y2 - y1), r = w / 2, nx = (-(y2 - y1) / L) * r, ny = ((x2 - x1) / L) * r, f = (v) => +v.toFixed(2);
  return `<path d="M${f(x1 + nx)} ${f(y1 + ny)} L${f(x2 + nx)} ${f(y2 + ny)} A${r} ${r} 0 0 0 ${f(x2 - nx)} ${f(y2 - ny)} L${f(x1 - nx)} ${f(y1 - ny)} A${r} ${r} 0 0 0 ${f(x1 + nx)} ${f(y1 + ny)} Z"/>`; };
const NEEDLE_G = bar(21, 28, 39.5, 9.5, 2.6);
export default {
  name: "sewing-kit", label: "Sewing kit", group: "Housekeeping", story: "Needle pulls a stitch, slips back in", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path d="${CORE}" fill="${C.base}"/>
  <path class="dt" d="M10 17 L28 15.5 M10 22 L28 20.5 M10 27 L28 25.5 M10 32 L28 30.5" fill="none" stroke="${C.shade}" stroke-width="1.2" stroke-linecap="round"/>
  <rect class="hl" x="12" y="14.5" width="1.8" height="20" rx=".9" fill="#fff" opacity=".35"/>
  ${solid(TOP, { base: C.spool, shade: C.spoolShade }, 1.2)}
  ${solid(BOT, { base: C.spool, shade: C.spoolShade }, 1.2)}
  <g data-part="needle">
    <path class="dt" d="${TAIL}" fill="none" stroke="${C.shade}" stroke-width="1.6" stroke-linecap="round"/>
    <path d="${NEEDLE_L}" fill="none" stroke="${C.needle}" stroke-width="2.4" stroke-linecap="round"/>
    <circle class="dt" cx="38.2" cy="10.8" r=".8" fill="#fff"/></g>
</svg>`,
  glyph: `
  <path d="${CORE}"/><path class="ko dt" d="M10 16.4 L28 14.9 V16.1 L10 17.6 Z M10 26.4 L28 24.9 V26.1 L10 27.6 Z"/>
  <path class="gap" d="${TOP}"/><path d="${TOP}"/><path class="gap" d="${BOT}"/><path d="${BOT}"/>
  <g data-part="needle">${NEEDLE_G.replace("<path", '<path class="gap"')}${NEEDLE_G}</g>`,
  line: `
  <path class="s" d="${CORE}"/><path class="dt" d="M13.5 21 L24.5 20"/>
  <path class="s lt" d="${TOP}"/><path class="s lt" d="${BOT}"/>
  <g data-part="needle"><path d="${NEEDLE_L}"/><path class="dt" d="${TAIL}"/></g>`,
  parts: { needle: null },
  motion: [{ verb: "slide", part: "needle", by: [4, -4], hold: 260, material: "zip" }],
  pen: { 0: [33.8, 6.2], 2: "M29.7 9.75 L8.3 9.75", 3: "M8.3 39.75 L29.7 39.75" },
};
