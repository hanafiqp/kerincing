import { solid, gloss } from "./kit.js";
const C = { base: "#FF6A45", shade: "#D44A27", light: "#FFE0D3", cuff: "#FFF4E6", cuffShade: "#E8D6BF" };
// Quilted oven mitt, upright: mitten body, thumb out to the left, padded cuff. The thumb pinches in to grab and lets go.
const HAND = "M15 34 V14 C15 8 19 5 25.5 5 C32 5 36 8.5 36 14 V34 Z";
const THUMB = "M16.5 31 C11 30 6.5 25 6 19.5 C5.7 16 8.5 14.3 11 15.6 C13 16.6 14.5 20 16.5 23 Z";
const CUFF = "M13 33 H38 A2 2 0 0 1 40 35 V41 A2 2 0 0 1 38 43 H13 A2 2 0 0 1 11 41 V35 A2 2 0 0 1 13 33 Z";
export default {
  name: "oven-mitt", label: "Oven mitt", group: "Kitchen", story: "Thumb pinches in to grab, lets go", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(HAND, C, 1.6)}
  <path class="dt" d="M22 9 V30 M29 8.5 V30" fill="none" stroke="${C.shade}" stroke-width="1.6" stroke-linecap="round" stroke-dasharray="2.5 2.5"/>
  ${gloss(19, 11, 4)}
  <g data-part="thumb">${solid(THUMB, C, 1.2)}</g>
  ${solid(CUFF, { base: C.cuff, shade: C.cuffShade }, 1.4)}
  <path class="dt" d="M15 38 H36" fill="none" stroke="${C.cuffShade}" stroke-width="1.6" stroke-linecap="round"/>
</svg>`,
  glyph: `
  <path d="${HAND}"/><rect class="ko dt" x="21.2" y="10" width="1.8" height="19" rx=".9"/><rect class="ko dt" x="28.2" y="10" width="1.8" height="19" rx=".9"/>
  <g data-part="thumb"><path class="gap" d="${THUMB}"/><path d="${THUMB}"/></g>
  <path class="gap" d="${CUFF}"/><path class="t2" d="${CUFF}"/>`,
  line: `
  <path class="s" d="${HAND}"/><path class="dt" d="M25.5 11 V28"/>
  <g data-part="thumb"><path class="s" d="${THUMB}"/></g>
  <path class="s lt" d="${CUFF}"/>`,
  parts: { thumb: null },
  motion: [{ verb: "open", part: "thumb", hinge: [16, 28], angle: 34, hold: 260, flop: 0.25, material: "soft", sfx: "rustle" }],
  pen: { 0: [48.8, 6.6], 2: "M16.75 29.1 L11.42 22.74 L8.82 16.5", 3: [39.2, 5.7] },
};
