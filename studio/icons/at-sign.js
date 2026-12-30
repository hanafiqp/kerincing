import { solid, gloss } from "./kit.js";
const C = { base: "#A855F7", shade: "#8235D9", light: "#F1E4FF" };
// A chunky "@": one filled outline (outer ring, tail, curl, stem and the "a" bowl) plus the bowl's hole.
const f = (n) => n.toFixed(2);
const pt = (r, deg, cx = 24, cy = 24) => `${f(cx + r * Math.cos((deg * Math.PI) / 180))} ${f(cy + r * Math.sin((deg * Math.PI) / 180))}`;
const R = 19, r = 12.5, TAIL = 68, B = [21.5, 24], RB = 7, HOLE = 3.2;
const AT = [
  `M${pt(R, TAIL)} A${R} ${R} 0 1 1 ${pt(R, 15)}`,          // outer edge: tail, bottom, left, top, right
  `C40 33.5 35 33.6 31.8 31.4 L${pt(RB, 32, ...B)}`,          // curl underside into the bowl
  `A${RB} ${RB} 0 1 1 ${pt(RB, -40, ...B)} L28.5 19.5`,       // round the bowl to the stem
  `A2.5 2.5 0 0 1 33.5 19.5 V27 C33.5 29.6 36.2 29.6 ${pt(r, 12)}`, // stem top, down, curl up into the ring
  `A${r} ${r} 0 1 0 ${pt(r, TAIL)}`,                          // inner edge back round to the tail
  `A3.25 3.25 0 0 1 ${pt(R, TAIL)} Z`,                        // round tail end
  `M${f(B[0] - HOLE)} ${B[1]} A${HOLE} ${HOLE} 0 1 0 ${f(B[0] + HOLE)} ${B[1]} A${HOLE} ${HOLE} 0 1 0 ${f(B[0] - HOLE)} ${B[1]} Z`,
].join(" ");
export default {
  name: "at-sign", label: "At sign", group: "Communication", story: "@ whirls round once, pops into place", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="at"><path class="sh" d="${AT}" fill="${C.shade}" fill-rule="evenodd" transform="translate(0 1.6)"/><path d="${AT}" fill="${C.base}" fill-rule="evenodd"/>
    ${gloss(15, 8.4, 9)}</g>
</svg>`,
  glyph: `
  <g data-part="at"><path d="${AT}" fill-rule="evenodd"/></g>`,
  line: `
  <g data-part="at"><path class="s" d="${AT}" fill-rule="evenodd"/></g>`,
  parts: { at: null },
  motion: [
    { verb: "spin", part: "at", pivot: [24, 24], turns: 1, duration: 700, sound: "whoosh" },
    { verb: "pop", part: "at", scale: 1.15, delay: 820 },
  ],
  pen: { 0: "M32 16 V26 A5 5 0 0 0 42 26 V24 A18 18 0 1 0 35 38.2 M32 24 A8 8 0 1 1 16 24 A8 8 0 1 1 32 24 Z" },
};
