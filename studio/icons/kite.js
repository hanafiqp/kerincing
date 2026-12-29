import { solid } from "./kit.js";
const C = { base: "#FF6B4A", shade: "#D94B2C", light: "#FFE0D6", bow: "#3FA9F5", bowShade: "#1F85D1", string: "#8A6A5A" };
const f = (v) => +v.toFixed(2);
// A diamond kite up and to the right, its line running down to the bottom-left corner,
// a tail with a bow hanging from the bottom point.
const KITE = "M28 4 L41 15 L28 32 L15 15 Z";
const TIP = [21.5, 23.5]; // bridle: where the line meets the kite
const TAIL = "M28 32 C24.5 35.5 31.5 38 27.5 42.5";
// One big bow on the tail: two rounded wings tied at a knot (small bows turn into navy blobs in fun).
const bowAt = (x, y) => `M${x} ${y} L${x - 5} ${y - 3.6} Q${x - 6.4} ${y} ${x - 5} ${y + 3.6} Z M${x} ${y} L${x + 5} ${y - 3.6} Q${x + 6.4} ${y} ${x + 5} ${y + 3.6} Z`;
const BOWS = [bowAt(28.2, 37.4)];
// Filled bar with round ends (the glyph layer has no strokes).
const bar = (x1, y1, x2, y2, w = 2) => { const L = Math.hypot(x2 - x1, y2 - y1), r = w / 2, nx = (-(y2 - y1) / L) * r, ny = ((x2 - x1) / L) * r;
  return `M${f(x1 + nx)} ${f(y1 + ny)} L${f(x2 + nx)} ${f(y2 + ny)} A${r} ${r} 0 0 0 ${f(x2 - nx)} ${f(y2 - ny)} L${f(x1 - nx)} ${f(y1 - ny)} A${r} ${r} 0 0 0 ${f(x1 + nx)} ${f(y1 + ny)} Z`; };
export default {
  name: "kite", label: "Kite", group: "Games & toys", story: "Kite dips in the wind, tail flutters", color: C.base, accent: C.bow,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path d="M${TIP[0]} ${TIP[1]} L6 44" fill="none" stroke="${C.string}" stroke-width="1.6" stroke-linecap="round"/>
  <g data-part="kite">
    <g data-part="tail"><path d="${TAIL}" fill="none" stroke="${C.string}" stroke-width="1.8" stroke-linecap="round"/>
      ${BOWS.map((d) => `<path d="${d}" fill="${C.bow}" stroke="${C.bow}" stroke-width="1" stroke-linejoin="round"/>`).join("")}</g>
    ${solid(KITE, C, 1.4)}
    <path d="M28 4 L41 15 H28 Z" fill="${C.light}"/><path d="M28 15 H15 L28 32 Z" fill="${C.light}"/>
    <path class="dt" d="M28 5 V31 M16 15 H40" fill="none" stroke="${C.shade}" stroke-width="1.6" stroke-linecap="round"/></g>
</svg>`,
  glyph: `
  <path d="${bar(TIP[0], TIP[1], 6, 44, 1.8)}"/>
  <g data-part="kite"><g data-part="tail"><path d="${bar(28, 32, 26, 36.5)} ${bar(26, 36.5, 30, 39.5)} ${bar(30, 39.5, 27.5, 42.5)}"/>
      ${BOWS.map((d) => `<path d="${d}"/>`).join("")}</g>
    <path d="${KITE}"/><path class="ko" d="M28 7 L37 15 H29 V8 Z"/><path class="ko" d="M27 16 H18.6 L27 27 Z"/></g>`,
  line: `
  <path d="M${TIP[0]} ${TIP[1]} L6 44"/>
  <g data-part="kite"><g data-part="tail"><path d="${TAIL}"/>${BOWS.map((d) => `<path class="s ac" d="${d}"/>`).join("")}</g>
    <path class="s" d="${KITE}"/><path d="M28 7.5 V29 M18.5 15 H37.5"/></g>`,
  parts: { kite: null, tail: "kite" },
  // The kite swings about the bridle where the line is tied; the tail trails it the other way.
  motion: [{ verb: "ring", part: "kite", pivot: TIP, style: "swing", amp: 10, cycles: 3, tone: "none", sfx: "wind", lag: { part: "tail", pivot: [28, 32], amp: 18 } }],
};
