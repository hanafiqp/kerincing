import { solid, gloss } from "./kit.js";
const C = { base: "#E9A23B", shade: "#BC7A18", light: "#FFEFD2", paper: "#FFF9EE", paperShade: "#E6D8C0", string: "#C9B79A" };
// A tea bag hanging from its paper tag: the tag is held still, the string and the stapled bag
// swing below it, then a drop of tea falls from the bag.
const TAG = "M19.5 2 H28.5 A2 2 0 0 1 30.5 4 V7.5 A2 2 0 0 1 28.5 9.5 H19.5 A2 2 0 0 1 17.5 7.5 V4 A2 2 0 0 1 19.5 2 Z";
const BAG = "M16.5 18.5 H31.5 A2.5 2.5 0 0 1 34 21 V36 A3 3 0 0 1 31 39 H17 A3 3 0 0 1 14 36 V21 A2.5 2.5 0 0 1 16.5 18.5 Z";
const DROP = "M24 40.5 C22.2 43 21.6 44 21.6 45 A2.4 2.4 0 0 0 26.4 45 C26.4 44 25.8 43 24 40.5 Z";
export default {
  name: "tea-bag", label: "Tea bag", group: "Drinks", story: "Bag swings on its string, drips", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path data-part="drip" d="${DROP}" fill="${C.base}" opacity="0"/>
  <g data-part="bag">
    <path d="M24 9 V20" stroke="${C.string}" stroke-width="1.6" stroke-linecap="round"/>
    ${solid(BAG, C, 1.4)}
    <rect x="14" y="22.5" width="20" height="1.6" fill="${C.shade}"/>
    <rect class="dt" x="18.5" y="28" width="2" height="2" rx="1" fill="${C.shade}"/><rect class="dt" x="26.5" y="32" width="2" height="2" rx="1" fill="${C.shade}"/>
    <rect class="dt" x="22.5" y="30" width="2" height="2" rx="1" fill="${C.light}"/>
    <rect x="22" y="18" width="4" height="3" rx=".8" fill="${C.paperShade}"/>
    <rect class="hl" x="16.5" y="26" width="2" height="8" rx="1" fill="#fff" opacity=".35"/></g>
  ${solid(TAG, { base: C.paper, shade: C.paperShade }, 1)}
  <rect class="dt" x="20.5" y="5" width="7" height="1.6" rx=".8" fill="${C.base}"/>
</svg>`,
  glyph: `
  <path data-part="drip" d="${DROP}" opacity="0"/>
  <g data-part="bag">
    <rect x="23.1" y="8.5" width="1.8" height="11"/>
    <path d="${BAG}"/>
    <rect class="ko" x="14" y="22.5" width="20" height="1.6"/></g>
  <path class="gap" d="${TAG}"/><path d="${TAG}"/>`,
  line: `
  <path data-part="drip" class="s" d="${DROP}" opacity="0"/>
  <g data-part="bag">
    <path d="M24 9.5 V18.5"/>
    <path class="s" d="${BAG}"/>
    <path d="M15 23.5 H33"/>
    <circle class="dot" cx="24" cy="20.5" r="1"/></g>
  <path class="s lt" d="${TAG}"/>`,
  parts: { drip: null, bag: null },
  motion: [
    { verb: "ring", part: "bag", pivot: [24, 9.5], style: "swing", amp: 12, cycles: 2, tone: "none" },
    { verb: "light", sfx: "water", glow: "drip", hold: 260, tone: "none", delay: 760 },
  ],
  pen: { 2: [26.6, 5.8] },
};
