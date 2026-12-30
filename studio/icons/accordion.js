import { solid, gloss } from "./kit.js";
const C = { base: "#F2464F", shade: "#C42B36", light: "#FFE3E4", bellows: "#FFC23D", bellowsShade: "#D9961A" };
// Piano accordion from the front: keyboard board on the left, button board on the right,
// pleated bellows between. The bellows squeeze in from both sides and breathe out again.
const LEFT = "M7 9 H15 V39 H7 A3 3 0 0 1 4 36 V12 A3 3 0 0 1 7 9 Z";
const RIGHT = "M33 11 H41 A3 3 0 0 1 44 14 V34 A3 3 0 0 1 41 37 H33 Z";
// Bellows: zig-zag top and bottom edges, 12.5 to 35.5, centre 24. The boards cover 2.5 units at each end.
const BELLOWS = "M12.5 12 L16.4 14 L20.2 12 L24 14 L27.8 12 L31.6 14 L35.5 12 V36 L31.6 34 L27.8 36 L24 34 L20.2 36 L16.4 34 L12.5 36 Z";
const FOLDS = "M20.2 14.5 V33.5 M27.8 14.5 V33.5";
const KEYS = `x="7" y="12.5" width="5" height="23" rx="1.4"`;
export default {
  name: "accordion", label: "Accordion", group: "Music", story: "Bellows squeeze, a reedy chord wheezes", color: C.base, accent: C.bellows,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="bellows">${solid(BELLOWS, { base: C.bellows, shade: C.bellowsShade }, 1.2)}
    <path d="${FOLDS}" fill="none" stroke="${C.bellowsShade}" stroke-width="1.6" stroke-linecap="round"/>
    <path class="dt" d="M16.4 14.5 V33.5 M24 14.5 V33.5 M31.6 14.5 V33.5" fill="none" stroke="${C.bellowsShade}" stroke-width=".8" opacity=".6"/></g>
  <g data-part="left">${solid(LEFT, C, 1.4)}
    <rect ${KEYS} fill="${C.light}"/>
    <path class="dt" d="M8.5 16 H12 M8.5 20 H12 M8.5 24 H12 M8.5 28 H12 M8.5 32 H12" stroke="${C.shade}" stroke-width="1.6" stroke-linecap="round"/>
    ${gloss(6.5, 10.4, 6)}</g>
  <g data-part="right">${solid(RIGHT, C, 1.4)}
    <circle cx="38.5" cy="18" r="2" fill="${C.light}"/><circle cx="38.5" cy="24" r="2" fill="${C.light}"/><circle cx="38.5" cy="30" r="2" fill="${C.light}"/></g>
</svg>`,
  glyph: `
  <g data-part="bellows"><path d="${BELLOWS}"/><rect class="ko" x="19.2" y="15" width="2" height="18" rx="1"/><rect class="ko" x="26.8" y="15" width="2" height="18" rx="1"/></g>
  <g data-part="left"><path class="gap" d="${LEFT}"/><path d="${LEFT}"/><rect class="ko" ${KEYS}/><path d="M7 18 H10 V20 H7 Z M7 23 H10 V25 H7 Z M7 28 H10 V30 H7 Z"/></g>
  <g data-part="right"><path class="gap" d="${RIGHT}"/><path d="${RIGHT}"/>
    <circle class="ko" cx="38.5" cy="18" r="1.8"/><circle class="ko" cx="38.5" cy="24" r="1.8"/><circle class="ko" cx="38.5" cy="30" r="1.8"/></g>`,
  line: `
  <g data-part="bellows"><path class="s ac" d="${BELLOWS}"/><path d="${FOLDS}"/></g>
  <g data-part="left"><path class="s" d="${LEFT}"/><rect class="s lt" ${KEYS}/><path d="M7.5 19 H9.6 M7.5 24 H9.6 M7.5 29 H9.6"/></g>
  <g data-part="right"><path class="s" d="${RIGHT}"/><circle class="dot" cx="38.5" cy="18" r="1"/><circle class="dot" cx="38.5" cy="24" r="1"/><circle class="dot" cx="38.5" cy="30" r="1"/></g>`,
  parts: { bellows: null, left: null, right: null },
  // The boards use the same open timeline as the bellows (rotate 0 + lift), so they stay on the bellows ends.
  motion: [
    { verb: "open", sfx: "reed", part: "bellows", hinge: [24, 24], mode: "fold", axis: "x", fold: 0.76, hold: 420 },
    { verb: "open", sfx: "none", part: "left", hinge: [15, 24], angle: 0, lift: [2.6, 0], hold: 420 },
    { verb: "open", sfx: "none", part: "right", hinge: [33, 24], angle: 0, lift: [-2.6, 0], hold: 420 },
  ],
  pen: { 2: [19.4, 6.2], 3: "M9.5 13.8 L9.5 34.2", 5: [14.6, 6.2] },
};
