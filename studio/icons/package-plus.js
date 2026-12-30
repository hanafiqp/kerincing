import { solid } from "./kit.js";
const C = { base: "#F0A04B", shade: "#C47A2A", light: "#FFE3B8" };
const A = { base: "#3B82F6", shade: "#2563C9" };
// Package family: the same cardboard cube, seen from one corner. FACES are its two sides, LID its top.
const FACES = "M6 15.6 L24 25.4 L42 15.6 V31 A5 5 0 0 1 39.4 35.4 L26.4 42.4 A5 5 0 0 1 21.6 42.4 L8.6 35.4 A5 5 0 0 1 6 31 Z";
const SIDES = "M6 17 L24 26.8 L42 17 V31 A5 5 0 0 1 39.4 35.4 L26.4 42.4 A5 5 0 0 1 21.6 42.4 L8.6 35.4 A5 5 0 0 1 6 31 Z"; // the same faces a little lower, so the solid drawing shows a clear seam
const LID = "M21.8 5.4 A4.6 4.6 0 0 1 26.2 5.4 L40.4 13 A1.6 1.6 0 0 1 40.4 15.8 L26.2 23.4 A4.6 4.6 0 0 1 21.8 23.4 L7.6 15.8 A1.6 1.6 0 0 1 7.6 13 Z";
const MARK = "M30.5 27.4 A3.5 3.5 0 0 1 37.5 27.4 L37.5 30.5 L40.6 30.5 A3.5 3.5 0 0 1 40.6 37.5 L37.5 37.5 L37.5 40.6 A3.5 3.5 0 0 1 30.5 40.6 L30.5 37.5 L27.4 37.5 A3.5 3.5 0 0 1 27.4 30.5 L30.5 30.5 Z";
export default {
  name: "package-plus", label: "Package plus", group: "Build & deploy", story: "A plus twirls in, box bounces", color: C.base, accent: A.base,
  body: "paper", size: 0.8,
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
    { verb: "spin", part: "mark", pivot: [34, 34], turns: 1, duration: 480, sfx: "add" },
    { verb: "press", part: "box", depth: 2, delay: 300 },
  ],
  pen: { 0: [102.8, 7.4], 2: [9.8, 6.2] },
};
