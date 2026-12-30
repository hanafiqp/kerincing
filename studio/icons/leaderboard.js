import { solid } from "./kit.js";
const C = { base: "#8B6CFF", shade: "#6447E0", light: "#ECE6FF", star: "#FFC83D", starShade: "#DB9E0F" };
// A winners' stand: first in the middle, second on the left, third on the right, a star over first.
const B2 = "M6.5 28 H17 V44 H6.5 A2.5 2.5 0 0 1 4 41.5 V30.5 A2.5 2.5 0 0 1 6.5 28 Z";
const B3 = "M31 33 H41.5 A2.5 2.5 0 0 1 44 35.5 V41.5 A2.5 2.5 0 0 1 41.5 44 H31 Z";
const B1 = "M18.5 21 H29.5 A2.5 2.5 0 0 1 32 23.5 V44 H16 V23.5 A2.5 2.5 0 0 1 18.5 21 Z";
const ONE = "M22 29.4 L24.6 27.6 V37", ONE_FAT = "M21.1 28.2 L23.8 26.4 A1.5 1.5 0 0 1 26.1 27.6 V37 A1.5 1.5 0 0 1 23.1 37 V30.4 L22.8 30.6 A1.5 1.5 0 0 1 21.1 28.2 Z";
// Star with five fat points.
const f = (n) => +n.toFixed(2);
const pts = [...Array(10)].map((_, i) => { const r = i % 2 ? 4.4 : 8, a = ((i * 36 - 90) * Math.PI) / 180; return [24 + r * Math.cos(a), 11.2 + r * Math.sin(a)]; });
const STAR = pts.map((p, i) => { // every corner a little rounded
  const [a, b] = [pts[(i + 9) % 10], pts[(i + 1) % 10]], k = i % 2 ? 0.1 : 0.28;
  return `${i ? "L" : "M"}${f(p[0] + (a[0] - p[0]) * k)} ${f(p[1] + (a[1] - p[1]) * k)} Q${f(p[0])} ${f(p[1])} ${f(p[0] + (b[0] - p[0]) * k)} ${f(p[1] + (b[1] - p[1]) * k)}`;
}).join(" ") + " Z";
export default {
  name: "leaderboard", label: "Leaderboard", group: "Charts", story: "Third, second, first rise; a star lands", color: C.base, accent: C.star,
  body: "wood", size: 1.6,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="third"><path d="${B3}" fill="${C.shade}"/></g><g data-part="second"><path d="${B2}" fill="${C.shade}"/></g>
  <g data-part="first"><path d="${B1}" fill="${C.base}"/><path d="${ONE_FAT}" fill="${C.light}"/></g>
  <g data-part="ride"><g data-part="star">${solid(STAR, { base: C.star, shade: C.starShade }, 1.2)}</g></g>
</svg>`,
  glyph: `
  <g data-part="third"><path d="${B3}"/></g><g data-part="second"><path d="${B2}"/></g>
  <g data-part="first"><path class="gap" d="${B1}"/><path d="${B1}"/><path class="ko" d="${ONE_FAT}"/></g>
  <g data-part="ride"><g data-part="star"><path d="${STAR}"/></g></g>`,
  line: `
  <g data-part="third"><path class="s" d="${B3}"/></g><g data-part="second"><path class="s" d="${B2}"/></g>
  <g data-part="first"><path class="s" d="${B1}"/><path d="${ONE}"/></g>
  <g data-part="ride"><g data-part="star"><path class="s ac" d="${STAR}"/></g></g>`,
  parts: { third: null, second: null, first: null, ride: null, star: "ride" },
  glass: { front: ["first"] },
  motion: [
    { verb: "open", part: "third", hinge: [37.5, 44], mode: "fold", fold: 0.4, hold: 0, sfx: "count" },
    { verb: "open", part: "second", hinge: [10.5, 44], mode: "fold", fold: 0.4, hold: 0, delay: 130, sfx: "none" },
    { verb: "open", part: "first", hinge: [24, 44], mode: "fold", fold: 0.72, hold: 60, delay: 260, sfx: "none" },
    { verb: "slide", part: "ride", by: [0, 6.4], hold: 0, delay: 240, material: "none" }, // the star rides down and up on first place
    { verb: "pop", part: "star", scale: 1.4, delay: 720, tone: "none", sfx: "none" },
  ],
  pen: { 1: [44.6, 5.6], 2: [13.4, 5.8] },
};
