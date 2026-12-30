import { solid, gloss } from "./kit.js";
const C = { base: "#B48CF0", shade: "#8B62D1", light: "#F1E8FF", water: "#3BB4F2" };
// A two-tier park fountain: wide basin, a stem, an upper bowl. A jet spurts up from the top
// and water spills from the bowl into the basin.
const BASIN = "M5 34 H43 V38 A5 5 0 0 1 38 43 H10 A5 5 0 0 1 5 38 Z";
const STEM = "M21 26 H27 V34 H21 Z";
const BOWL = "M13 20 H35 C35 23.5 31 26 27 26 H21 C17 26 13 23.5 13 20 Z";
const DROP = "M24 4.5 C26 6.5 27 8 27 9.5 A3 3 0 0 1 21 9.5 C21 8 22 6.5 24 4.5 Z";
const bar = (x1, y1, x2, y2, w = 2.4) => { const L = Math.hypot(x2 - x1, y2 - y1), r = w / 2, nx = (-(y2 - y1) / L) * r, ny = ((x2 - x1) / L) * r, f = (v) => +v.toFixed(2);
  return `<path d="M${f(x1 + nx)} ${f(y1 + ny)} L${f(x2 + nx)} ${f(y2 + ny)} A${r} ${r} 0 0 0 ${f(x2 - nx)} ${f(y2 - ny)} L${f(x1 - nx)} ${f(y1 - ny)} A${r} ${r} 0 0 0 ${f(x1 + nx)} ${f(y1 + ny)} Z"/>`; };
const FALLS = "M12.5 21.5 C9 23 8 27 8.5 31.5 M35.5 21.5 C39 23 40 27 39.5 31.5";
export default {
  name: "fountain", label: "Fountain", group: "Maps & places", story: "Jet spurts up, water splashes down", color: C.base, accent: C.water,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path d="${FALLS}" fill="none" stroke="${C.water}" stroke-width="2.4" stroke-linecap="round"/>
  <g data-part="spray"><path d="M24 19.5 V12" stroke="${C.water}" stroke-width="2.6" stroke-linecap="round"/><path d="${DROP}" fill="${C.water}"/></g>
  ${solid(STEM, C, 0)}
  ${solid(BOWL, C, 1.2)}
  ${solid(BASIN, C, 1.4)}
  <rect x="9" y="34" width="30" height="2.6" rx="1.3" fill="${C.water}" opacity=".85"/>
  <rect class="dt" x="15" y="38.5" width="18" height="1.8" rx=".9" fill="${C.shade}" opacity=".5"/>
  ${gloss(16, 21, 7)}
</svg>`,
  glyph: `
  ${bar(12.5, 21.5, 8.5, 31.5)}${bar(35.5, 21.5, 39.5, 31.5)}
  <g data-part="spray">${bar(24, 19.5, 24, 12)}<path d="${DROP}"/></g>
  <path d="${STEM}"/>
  <path class="gap" d="${BOWL}"/><path d="${BOWL}"/>
  <path class="gap" d="${BASIN}"/><path d="${BASIN}"/><rect class="ko dt" x="15" y="38" width="18" height="2.2" rx="1.1"/>`,
  line: `
  <path class="liq" d="${FALLS}"/>
  <g data-part="spray"><path class="liq" d="M24 19.5 V12"/><path class="s ac" d="${DROP}"/></g>
  <path class="s" d="${STEM}"/>
  <path class="s" d="${BOWL}"/>
  <path class="s" d="${BASIN}"/>`,
  parts: { spray: null },
  motion: [{ verb: "pop", part: "spray", scale: 1.3, beats: 2, gap: 140, origin: "50% 100%", tone: "none", sfx: "water" }],
  pen: { 4: "M33.99 21.86 L30.19 22.47 Q26.96 23 23.67 22.99 Q20.39 22.98 17.19 22.35 L13.99 21.72", 5: [39.8, 6.5] },
};
