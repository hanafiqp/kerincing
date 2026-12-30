import { solid, gloss } from "./kit.js";
const C = { base: "#3B82F6", shade: "#2563D6", light: "#FFF6D6" };
// A video frame with two centred caption lines along the bottom, like film subtitles.
const FRAME = "M9 8 H39 A5 5 0 0 1 44 13 V35 A5 5 0 0 1 39 40 H9 A5 5 0 0 1 4 35 V13 A5 5 0 0 1 9 8 Z";
const pill = (x, y, w, h = 5) => `M${x + h / 2} ${y} H${x + w - h / 2} A${h / 2} ${h / 2} 0 0 1 ${x + w - h / 2} ${y + h} H${x + h / 2} A${h / 2} ${h / 2} 0 0 1 ${x + h / 2} ${y} Z`;
const LINE1 = pill(9, 23.5, 30);
const LINE2 = pill(14, 31.5, 20);
export default {
  name: "subtitles", label: "Subtitles", group: "Media controls", story: "Captions pop up, line by line", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(FRAME, C, 1.6)}${gloss(10, 10.4, 12)}
  <path data-part="line1" d="${LINE1}" fill="${C.light}"/>
  <path data-part="line2" d="${LINE2}" fill="${C.light}"/>
</svg>`,
  glyph: `
  <path d="${FRAME}"/>
  <path data-part="line1" class="ko" d="${LINE1}"/>
  <path data-part="line2" class="ko" d="${LINE2}"/>`,
  line: `
  <path class="s" d="${FRAME}"/>
  <path data-part="line1" class="s lt" d="${LINE1}"/>
  <path data-part="line2" class="s lt" d="${LINE2}"/>`,
  parts: { line1: null, line2: null },
  motion: [
    { verb: "pop", part: "line1", scale: 1.15, sfx: "typing" },
    { verb: "pop", part: "line2", scale: 1.2, delay: 200, tone: "none" },
  ],
  pen: { 0: [39.2, 7.4], 1: "M37.7 26 L10.3 26", 2: "M32.7 34 L15.3 34" },
};
