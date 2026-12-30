import { solid } from "./kit.js";
const C = { base: "#FFC21F", shade: "#DB9A00", light: "#FFF1C4" };
const A = { base: "#2F9BFF", shade: "#1A74D1", light: "#DDF0FF" };

// Open hand: same palm, thumb and cuff as cursor-hand, four fingers up.
// Palm and fingers are left open where they meet, so no line crosses the hand.
const PALM = "M43 24 V29.5 C43 34 41 36.5 40.4 40 H20 C17.6 35.5 11.4 31.4 7 27 A3.7 3.7 0 0 1 12.1 21.6 L16 25.4 V24";
const FINGERS = "M16 27 V11 A3.4 3.4 0 0 1 22.8 11 V7.4 A3.4 3.4 0 0 1 29.6 7.4 V8.6 A3.4 3.4 0 0 1 36.4 8.6 V13 A3.3 3.3 0 0 1 43 13 V27";
const CUFF = "M20 36.5 H40.5 A2.6 2.6 0 0 1 43.1 39.1 V41.4 A2.6 2.6 0 0 1 40.5 44 H20 A2.6 2.6 0 0 1 17.4 41.4 V39.1 A2.6 2.6 0 0 1 20 36.5 Z";
export default {
  name: "cursor-grab", label: "Grab cursor", group: "Cursors & actions", story: "Open hand closes, then lets go", color: C.base, accent: A.base, body: "ui", size: 0.5,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="palm">${solid(PALM, C, 1.4)}</g>${solid(CUFF, A, 1.4)}
  <g data-part="fingers"><path d="${FINGERS}" fill="${C.base}"/><path d="M22.8 12 V22 M29.6 10 V22 M36.4 13 V22" fill="none" stroke="${C.shade}" stroke-width="1.8" stroke-linecap="round"/></g>
</svg>`,
  glyph: `
  <g data-part="palm"><path d="${PALM}"/></g><path class="gap" d="${CUFF}"/><path d="${CUFF}"/>
  <g data-part="fingers"><path d="${FINGERS}"/><rect class="ko" x="21.8" y="10.6" width="2" height="12.4" rx="1"/><rect class="ko" x="28.6" y="8.2" width="2" height="14.8" rx="1"/><rect class="ko" x="35.4" y="12.6" width="2" height="10.4" rx="1"/></g>`,
  line: `
  <g data-part="palm"><path class="s" d="${PALM}"/></g><path class="s ac" d="${CUFF}"/>
  <g data-part="fingers"><path class="s" d="${FINGERS}"/><path d="M22.8 12 V21"/><path d="M29.6 9 V21"/><path d="M36.4 13 V21"/></g>`,
  parts: { palm: null, fingers: null },
  motion: [
    { verb: "open", part: "fingers", mode: "fold", hinge: [29.5, 27], fold: 0.5, hold: 380, material: "soft", sfx: "clasp" },
  ],
  glass: { front: ["palm", "fingers"] },
  pen: { 1: "M18.7 40.25 L41.8 40.25" },
};
