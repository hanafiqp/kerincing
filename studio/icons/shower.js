import { solid } from "./kit.js";
const C = { base: "#3C8CE7", shade: "#2566B8", light: "#CFE3FA", water: "#7FC4FF" };
// Riser up the wall, arm across, then down into the head.
const PIPE = "M8 41 V12 A5 5 0 0 1 13 7 H28.5 A3 3 0 0 1 31.5 10 V13 H28 V11.5 A1 1 0 0 0 27 10.5 H13 A1.5 1.5 0 0 0 11.5 12 V41 Z";
const HEAD = "M23 13 H36.5 L40 19 A1.5 1.5 0 0 1 38.7 21.2 H20.8 A1.5 1.5 0 0 1 19.5 19 Z";
const jet = (x1, x2) => `<path d="M${x1} 23.5 L${x2} 42"/>`;
// Glyph has no strokes: a line becomes a filled capsule from (x1,y1) to (x2,y2).
const cap = (x1, y1, x2, y2, w = 2.4) => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI, l = Math.hypot(x2 - x1, y2 - y1), f = (v) => +v.toFixed(2);
  return `<rect x="${f(x1 - w / 2)}" y="${f(y1 - w / 2)}" width="${f(l + w)}" height="${w}" rx="${w / 2}" transform="rotate(${f(a)} ${f(x1)} ${f(y1)})"/>`;
};
const JETS = [[23.5, 21.5], [27.8, 27], [32, 32.5], [36.2, 38]];
const drops = JETS.flatMap(([x1, x2]) => [[0, 0.17], [0.38, 0.55], [0.76, 0.93]]
  .map(([a, b]) => cap(x1 + (x2 - x1) * a, 23.5 + 18.5 * a, x1 + (x2 - x1) * b, 23.5 + 18.5 * b, 2.2))).join("");
export default {
  name: "shower", label: "Shower", group: "Room", story: "Valve turns, water rains down", color: C.base, accent: "#4fb3ee",
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="water" opacity="0" fill="none" stroke="${C.water}" stroke-width="2.2" stroke-linecap="round" stroke-dasharray="4 3">
    ${jet(23.5, 21.5)}${jet(27.8, 27)}${jet(32, 32.5)}${jet(36.2, 38)}</g>
  ${solid(PIPE, C, 1.2)}
  ${solid(HEAD, C, 1.2)}
  <rect class="dt" x="22.5" y="19.2" width="15" height="1.6" rx=".8" fill="${C.light}" opacity=".7"/>
  <rect x="6" y="40" width="7.5" height="3.5" rx="1.5" fill="${C.shade}"/>
  <g data-part="handle">
    <rect x="9.75" y="26.5" width="7.5" height="3" rx="1.5" fill="${C.shade}"/>
    <circle cx="9.75" cy="28" r="3.2" fill="${C.light}"/></g>
</svg>`,
  glyph: `
  <g data-part="water" opacity="0">${drops}</g>
  <path d="${PIPE}"/><path d="${HEAD}"/><rect x="6" y="40" width="7.5" height="3.5" rx="1.5"/>
  <rect class="ko dt" x="22.5" y="19.2" width="15" height="1.6" rx=".8"/>
  <g data-part="handle"><circle class="gap" cx="9.75" cy="28" r="3.2"/><rect x="9.75" y="26.5" width="7.5" height="3" rx="1.5"/>
    <circle cx="9.75" cy="28" r="3.2"/><circle class="ko" cx="9.75" cy="28" r="1.1"/></g>`,
  line: `
  <g data-part="water" class="liq" opacity="0" stroke-dasharray="4 3">${JETS.map(([a, b]) => `<path d="M${a} 23.5 L${b} 42"/>`).join("")}</g>
  <path class="s" d="M6.75 40.5 V11.5 A5.75 5.75 0 0 1 12.5 5.75 H28.5 A3.5 3.5 0 0 1 32 9.25 V13 H27.5 V12.75 A1 1 0 0 0 26.5 11.75 H13.75 A1 1 0 0 0 12.75 12.75 V40.5 A3 3 0 0 1 6.75 40.5 Z"/>
  <path class="s" d="${HEAD}"/>
  <g data-part="handle"><path d="M12 28 H17"/><circle class="s lt" cx="9.75" cy="28" r="3.4"/></g>`,
  parts: { water: null, handle: null },
  motion: [{ verb: "pour", sfx: "water", part: "handle", pivot: [9.75, 28], angle: -50, hold: 900, stream: "water" }],
  pen: { 4: "M9.75 42.2 L9.75 10.97 L11.97 8.75 L24.63 8.75 Q25.83 8.75 27 9.06 Q28.17 9.38 29.37 9.4 L30.77 9.43", 5: [5.6, 5.6] },
};
