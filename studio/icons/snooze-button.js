import { solid } from "./kit.js";
const C = { base: "#FFC531", shade: "#DA9D0C", light: "#FFF4CC", ink: "#9A6A00" };
// Big snooze button: a domed yellow cap with a Z on it, set in a chunky box.
// Slap it: the cap goes down and sleepy Zs drift up.
const BASE = "M10 30.5 H38 A4 4 0 0 1 42 34.5 V39.5 A4 4 0 0 1 38 43.5 H10 A4 4 0 0 1 6 39.5 V34.5 A4 4 0 0 1 10 30.5 Z";
const CAP = "M11.5 32 V25.5 C11.5 18.5 17 14.5 24 14.5 C31 14.5 36.5 18.5 36.5 25.5 V32 Z";
// A thick Z, top-left corner at (x, y), size k (8 units tall at k = 1).
const Z = (x, y, k = 1) => {
  const p = [[0, 0], [7, 0], [7, 1.9], [2.7, 6.1], [7, 6.1], [7, 8], [0, 8], [0, 6.1], [4.3, 1.9], [0, 1.9]];
  return "M" + p.map(([a, b]) => `${(x + a * k).toFixed(2)} ${(y + b * k).toFixed(2)}`).join(" L") + " Z";
};
const ZL = (x, y, k = 1) => `M${x} ${y} H${x + 6 * k} L${x} ${y + 7 * k} H${x + 6 * k}`;
const ZCAP = Z(19.5, 18.5, 1.3);
export default {
  name: "snooze-button", label: "Snooze button", group: "Time", story: "Slap the button, sleepy Zs float up", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="zz" opacity="0"><path d="${Z(33, 9, 0.8)}" fill="${C.shade}"/><path d="${Z(39.5, 3.5, 0.6)}" fill="${C.shade}"/></g>
  <g data-part="cap">${solid(CAP, C, 1.6)}
    <path d="${ZCAP}" fill="${C.light}"/>
    <path class="hl" d="M15 25 C15.5 21.5 17.5 19.5 20 18.6" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="2" stroke-linecap="round"/></g>
  ${solid(BASE, { base: C.shade, shade: C.ink }, 1.4)}
  <rect class="dt" x="11" y="36" width="26" height="2.2" rx="1.1" fill="${C.ink}" opacity=".45"/>
</svg>`,
  glyph: `
  <g data-part="zz" opacity="0"><path d="${Z(33, 9, 0.8)}"/><path d="${Z(39.5, 3.5, 0.6)}"/></g>
  <g data-part="cap"><path d="${CAP}"/><path class="ko" d="${ZCAP}"/></g>
  <path class="gap" d="${BASE}"/><path d="${BASE}"/>`,
  line: `
  <g data-part="zz" opacity="0"><path d="${ZL(33.5, 9.5, 0.9)}"/><path d="${ZL(40, 3.5, 0.7)}"/></g>
  <g data-part="cap"><path class="s" d="${CAP}"/><path d="${ZL(20.5, 19.5, 1.2)}"/></g>
  <path class="s" d="${BASE}"/>`,
  parts: { zz: null, cap: null },
  motion: [
    { verb: "press", part: "cap", depth: 3, hold: 260 },
    { verb: "light", glow: "zz", hold: 520, tone: "none", delay: 180 },
    { verb: "slide", part: "zz", by: [2, -3], hold: 420, material: "none", delay: 180 },
  ],
  pen: { 2: [33.2, 5.8], 4: [31.4, 6.6] },
};
