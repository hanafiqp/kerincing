import { solid } from "./kit.js";
const C = { base: "#F0A04B", shade: "#C47A2A", light: "#FFE3B8" };
const A = { base: "#34C96B", shade: "#22994D" };
// Package family: the same cardboard cube, seen from one corner. FACES are its two sides, LID its top.
const FACES = "M6 15.6 L24 25.4 L42 15.6 V31 A5 5 0 0 1 39.4 35.4 L26.4 42.4 A5 5 0 0 1 21.6 42.4 L8.6 35.4 A5 5 0 0 1 6 31 Z";
const SIDES = "M6 17 L24 26.8 L42 17 V31 A5 5 0 0 1 39.4 35.4 L26.4 42.4 A5 5 0 0 1 21.6 42.4 L8.6 35.4 A5 5 0 0 1 6 31 Z"; // the same faces a little lower, so the solid drawing shows a clear seam
const LID = "M21.8 5.4 A4.6 4.6 0 0 1 26.2 5.4 L40.4 13 A1.6 1.6 0 0 1 40.4 15.8 L26.2 23.4 A4.6 4.6 0 0 1 21.8 23.4 L7.6 15.8 A1.6 1.6 0 0 1 7.6 13 Z";
const MARK = "M27.97 31.53 L31.32 34.87 L38.86 26.2 A3.5 3.5 0 0 1 44.14 30.8 L34.14 42.3 A3.5 3.5 0 0 1 29.03 42.47 L23.03 36.47 A3.5 3.5 0 0 1 27.97 31.53 Z";
export default {
  name: "package-check", label: "Package check", group: "Build & deploy", story: "Box lands, a check pops on", color: C.base, accent: A.base,
  body: "paper", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="box">${solid(FACES, C, 1.6)}<rect x="22.8" y="25" width="2.4" height="17.6" fill="${C.shade}"/>
    <g data-part="lid"><path class="sh" d="${LID}" fill="${C.shade}" transform="translate(0 1)"/><path d="${LID}" fill="${C.light}"/></g></g>
  <g data-part="mark">${solid(MARK, A, 1.4)}</g>
</svg>`,
  glyph: `
  <g data-part="box"><path d="${SIDES}"/><rect class="ko" x="22.6" y="25" width="2.8" height="18"/>
    <g data-part="lid"><path class="gap" d="${LID}"/><path d="${LID}"/></g></g>
  <g data-part="mark"><path class="gap" d="${MARK}"/><path class="t2" d="${MARK}"/></g>`,
  line: `
  <g data-part="box"><path class="s" d="${FACES}"/><path d="M24 25 V42"/>
    <g data-part="lid"><path class="s lt" d="${LID}"/></g></g>
  <path data-part="mark" class="s ac" d="${MARK}"/>`,
  parts: { box: null, lid: "box", mark: null },
  glass: { front: ["box"], back: ["lid"], top: ["mark"] },
  motion: [
    { verb: "slide", part: "box", by: [0, -5], hold: 20 },
    { verb: "pop", part: "mark", scale: 1.35, tone: "none", sfx: "success", delay: 420 },
  ],
  pen: { 0: [102.8, 7.4], 2: [9.8, 6.2] },
};
