import { solid, gloss } from "./kit.js";
import { lionRoar } from "../samples/lion.js";
const C = { base: "#F28A2E", shade: "#CC6614", light: "#FFF1D6", face: "#FFC94D", faceShade: "#E0A21E", dark: "#5A2A1E" };
// Lion head seen from the front: a big scalloped mane, a round face with ears, a pale muzzle; the mouth opens to roar.
const MANE = (() => {
  const R = 16, n = 12, p = (k) => [24 + R * Math.sin((k * 2 * Math.PI) / n), 24 - R * Math.cos((k * 2 * Math.PI) / n)].map((v) => v.toFixed(2)).join(" ");
  let d = `M${p(0)}`;
  for (let k = 1; k <= n; k++) d += ` A4.3 4.3 0 0 1 ${p(k)}`;
  return d + " Z";
})();
const disc = (cx, cy, r) => `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
const EARS = disc(14.5, 14.5, 3.8) + " " + disc(33.5, 14.5, 3.8);
const FACE = disc(24, 25, 11);
const MUZZLE = "M17.5 30 A6.5 4.5 0 0 1 30.5 30 A6.5 4.5 0 0 1 17.5 30 Z";
const NOSE = "M21.4 26.4 H26.6 Q27 26.5 26.7 27 L24.5 29.6 Q24 30.1 23.5 29.6 L21.3 27 Q21 26.5 21.4 26.4 Z";
const MOUTH = "M20.5 32.5 A3.5 2.6 0 0 1 27.5 32.5 A3.5 2.6 0 0 1 20.5 32.5 Z";
export default {
  name: "lion", label: "Lion", group: "Animals", body: "creature", size: 3.4, time: 2200, sample: lionRoar, glass: { front: ["head"], back: ["mane"] }, story: "Mane puffs out, mouth opens to roar", color: C.base, accent: C.face,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="mane">${solid(MANE, C, 1.4)}</g>
  <path d="${EARS}" fill="${C.face}"/>
  <circle class="dt" cx="14.5" cy="14.5" r="1.8" fill="${C.faceShade}"/><circle class="dt" cx="33.5" cy="14.5" r="1.8" fill="${C.faceShade}"/>
  <g data-part="head">${solid(FACE, { base: C.face, shade: C.faceShade }, 1.2)}</g>
  <path d="${MUZZLE}" fill="${C.light}"/>
  <circle cx="19.5" cy="22" r="1.7" fill="${C.dark}"/><circle cx="28.5" cy="22" r="1.7" fill="${C.dark}"/>
  <g data-part="mouth" opacity="0"><path d="${MOUTH}" fill="${C.dark}"/></g>
  <path d="${NOSE}" fill="${C.dark}"/>
  ${gloss(18, 17, 5)}
</svg>`,
  glyph: `
  <g data-part="mane"><path d="${MANE}"/></g>
  <path class="gap" d="${EARS}"/><path d="${EARS}"/>
  <path class="gap" d="${FACE}"/><g data-part="head"><path d="${FACE}"/></g>
  <circle class="ko" cx="19.5" cy="22" r="1.7"/><circle class="ko" cx="28.5" cy="22" r="1.7"/>
  <path class="ko" d="${NOSE}"/>
  <g data-part="mouth" opacity="0"><path class="ko" d="${MOUTH}"/></g>`,
  line: `
  <g data-part="mane"><path class="s" d="${MANE}"/></g>
  <path class="s ac" d="${EARS}"/><g data-part="head"><path class="s ac" d="${FACE}"/></g>
  <circle class="dot" cx="19.5" cy="22" r="1.2"/><circle class="dot" cx="28.5" cy="22" r="1.2"/>
  <path d="M20.5 31 Q24 34 27.5 31"/>
  <g data-part="mouth" opacity="0"><path class="s" d="${MOUTH}"/></g>
  <path class="s" d="${NOSE}"/>`,
  parts: { mane: null, head: null, mouth: null },
  face: { x: 24, y: 22, s: 1.4 },
  motion: [
    { verb: "pop", sfx: "roar", part: "mane", scale: 1.12, beats: 2, gap: 0, tone: "beat" },
    { verb: "light", glow: "mouth", hold: 1300, tone: "none", sfx: "none" },
  ],
  pen: { 2: [30.2, 5.6] },
};
