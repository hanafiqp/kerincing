import { solid } from "./kit.js";
const C = { base: "#F0A04B", shade: "#C47A2A", light: "#FFE3B8" };
const A = { base: "#FFD65C", shade: "#D9A92A" };
// Package family: the same cardboard cube, seen from one corner. FACES are its two sides, LID its top.
const FACES = "M6 15.6 L24 25.4 L42 15.6 V31 A5 5 0 0 1 39.4 35.4 L26.4 42.4 A5 5 0 0 1 21.6 42.4 L8.6 35.4 A5 5 0 0 1 6 31 Z";
const SIDES = "M6 17 L24 26.8 L42 17 V31 A5 5 0 0 1 39.4 35.4 L26.4 42.4 A5 5 0 0 1 21.6 42.4 L8.6 35.4 A5 5 0 0 1 6 31 Z"; // the same faces a little lower, so the solid drawing shows a clear seam
const LID = "M21.8 5.4 A4.6 4.6 0 0 1 26.2 5.4 L40.4 13 A1.6 1.6 0 0 1 40.4 15.8 L26.2 23.4 A4.6 4.6 0 0 1 21.8 23.4 L7.6 15.8 A1.6 1.6 0 0 1 7.6 13 Z";
const INSIDE = "M24 7.5 L36.5 14.4 L24 21.2 L11.5 14.4 Z"; // seen when the lid is up
export default {
  name: "package", label: "Package", group: "Build & deploy", story: "Lid flips up, drops shut", color: C.base, accent: A.base,
  body: "paper", size: 1.4,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="box">${solid(FACES, C, 1.6)}<rect x="22.8" y="25" width="2.4" height="17.6" fill="${C.shade}"/>
    <path d="${LID}" fill="${C.shade}"/><path d="${INSIDE}" fill="${A.base}"/>
    <g data-part="lid"><path class="sh" d="${LID}" fill="${C.shade}" transform="translate(0 1)"/><path d="${LID}" fill="${C.light}"/></g></g>
</svg>`,
  glyph: `
  <g data-part="box"><path d="${SIDES}"/><rect class="ko" x="22.6" y="25" width="2.8" height="18"/>
    <g data-part="lid"><path class="gap" d="${LID}"/><path d="${LID}"/></g></g>`,
  line: `
  <g data-part="box"><path class="s" d="${FACES}"/><path d="M24 25 V42"/><path class="s" d="${LID}"/><path class="s ac" d="${INSIDE}"/>
    <g data-part="lid"><path class="s lt" d="${LID}"/></g></g>`,
  parts: { box: null, lid: "box" },
  glass: { front: ["box"], back: ["lid"] },
  motion: [
    { verb: "open", part: "lid", hinge: [7, 14.4], angle: -24, lift: [0, -1], hold: 260 },
    { verb: "press", part: "box", depth: 1.4, delay: 600, sfx: "none" },
  ],
  pen: { 0: [47.6, 7.4], 3: 0 },
};
