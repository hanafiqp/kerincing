import { solid } from "./kit.js";
const C = { base: "#7A6BFF", shade: "#5747D9", last: "#FFC83D", lastShade: "#DB9E0F" };
// Three stages, each narrower than the one above; the last one is what is left.
const S1 = "M6.6 5 H41.4 A2.6 2.6 0 0 1 43.8 8.6 L41.5 14.4 A2.6 2.6 0 0 1 39.1 16 H8.9 A2.6 2.6 0 0 1 6.5 14.4 L4.2 8.6 A2.6 2.6 0 0 1 6.6 5 Z";
const S2 = "M12.7 19 H35.3 A2.6 2.6 0 0 1 37.7 22.6 L35.4 28.4 A2.6 2.6 0 0 1 33 30 H15 A2.6 2.6 0 0 1 12.6 28.4 L10.3 22.6 A2.6 2.6 0 0 1 12.7 19 Z";
const S3 = "M18.8 33 H29.2 A2.6 2.6 0 0 1 31.6 36.6 L29.4 42.3 A2.6 2.6 0 0 1 27 44 H21 A2.6 2.6 0 0 1 18.6 42.3 L16.4 36.6 A2.6 2.6 0 0 1 18.8 33 Z";
export default {
  name: "funnel-chart", label: "Funnel chart", group: "Charts", story: "Each stage taps the next, last one pays", color: C.base, accent: C.last,
  body: "plastic", size: 0.9,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="s1">${solid(S1, C, 1.4)}<rect class="hl" x="10" y="7" width="10" height="1.6" rx=".8" fill="#fff" opacity=".35"/></g>
  <g data-part="s2">${solid(S2, C, 1.4)}</g>
  <g data-part="s3">${solid(S3, { base: C.last, shade: C.lastShade }, 1.4)}</g>
</svg>`,
  glyph: `
  <g data-part="s1"><path d="${S1}"/></g><g data-part="s2"><path d="${S2}"/></g><g data-part="s3"><path d="${S3}"/></g>`,
  line: `
  <g data-part="s1"><path class="s" d="${S1}"/></g><g data-part="s2"><path class="s" d="${S2}"/></g><g data-part="s3"><path class="s ac" d="${S3}"/></g>`,
  parts: { s1: null, s2: null, s3: null },
  motion: [
    { verb: "press", part: "s1", depth: 3, sfx: "fall" },
    { verb: "press", part: "s2", depth: 3, delay: 130, sfx: "none" },
    { verb: "pop", part: "s3", scale: 1.22, delay: 280, tone: "none", sfx: "none" },
  ],
  pen: { 0: [26, 6.7], 1: [26.6, 5.6] },
};
