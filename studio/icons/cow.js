import { solid, gloss } from "./kit.js";
const C = { base: "#BF7D52", shade: "#99592F", light: "#FFE4CF", muzzle: "#FFB3BF", muzzleShade: "#E58A99", horn: "#FFF1D6", hornShade: "#E3CFA8", patch: "#FFF4E6" };
// Cow head from the front: a broad brow with two short horns, ears sticking out sideways,
// a cream patch over one side of the face and a wide pink muzzle. The head nods, the ears flick: moo.
const HEAD = "M14 16 C14 11 18 8.5 24 8.5 C30 8.5 34 11 34 16 L33 29 H15 Z";
const MUZZLE = "M12.5 32 C12.5 28.5 15 26.5 18.5 26.5 H29.5 C33 26.5 35.5 28.5 35.5 32 V35 C35.5 38.8 32.5 41.5 28.5 41.5 H19.5 C15.5 41.5 12.5 38.8 12.5 35 Z";
const EAR_L = "M15 14.5 C11 12 6 12.5 4.5 16.5 C6.5 20.5 11 21 15 19.5 Z";
const EAR_R = "M33 14.5 C37 12 42 12.5 43.5 16.5 C41.5 20.5 37 21 33 19.5 Z";
const HORNS = "M17 12.5 C12.5 11 10.4 7 11.8 2.8 C14 6 18 7 22 8.4 Z M31 12.5 C35.5 11 37.6 7 36.2 2.8 C34 6 30 7 26 8.4 Z";
const PATCH = "M25.5 8.6 C30.7 8.9 34 11.3 34 16 L33.3 25 C28.5 25 25.2 22 25.2 17.5 C25.2 14.5 27.5 12 25.5 8.6 Z";
export default {
  name: "cow", label: "Cow", group: "Pets & farm", story: "Cow nods, ears flick: moo", color: C.base, accent: C.muzzle,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="head">
    ${solid(HORNS, { base: C.horn, shade: C.hornShade }, 0.8)}
    <g data-part="earL">${solid(EAR_L, C, 1)}<path class="dt" d="M13 16 C10.5 15 8 15.2 7 16.6 C8.5 18.3 11 18.5 13 17.8 Z" fill="${C.muzzle}"/></g>
    <g data-part="earR">${solid(EAR_R, C, 1)}<path class="dt" d="M35 16 C37.5 15 40 15.2 41 16.6 C39.5 18.3 37 18.5 35 17.8 Z" fill="${C.muzzle}"/></g>
    ${solid(HEAD, C, 1.2)}
    <path d="${PATCH}" fill="${C.patch}"/>
    <circle cx="19" cy="18.5" r="1.8" fill="#3B2A24"/><circle cx="29.2" cy="18.5" r="1.8" fill="#3B2A24"/>
    ${solid(MUZZLE, { base: C.muzzle, shade: C.muzzleShade }, 1.4)}
    <ellipse cx="19.5" cy="34" rx="1.6" ry="2.2" fill="${C.muzzleShade}"/><ellipse cx="28.5" cy="34" rx="1.6" ry="2.2" fill="${C.muzzleShade}"/>
    ${gloss(17, 11.5, 5)}</g>
</svg>`,
  glyph: `
  <g data-part="head"><path d="${HORNS}"/>
    <g data-part="earL"><path d="${EAR_L}"/></g><g data-part="earR"><path d="${EAR_R}"/></g>
    <path class="gap" d="${HEAD}"/><path d="${HEAD}"/>
    <circle class="ko" cx="19" cy="18.5" r="1.9"/><circle class="ko" cx="29.2" cy="18.5" r="1.9"/>
    <path class="gap" d="${MUZZLE}"/><path d="${MUZZLE}"/>
    <ellipse class="ko" cx="19.5" cy="34" rx="1.7" ry="2.3"/><ellipse class="ko" cx="28.5" cy="34" rx="1.7" ry="2.3"/></g>`,
  line: `
  <g data-part="head"><path class="s lt" d="${HORNS}"/>
    <g data-part="earL"><path class="s" d="${EAR_L}"/></g><g data-part="earR"><path class="s" d="${EAR_R}"/></g>
    <path class="s" d="${HEAD}"/><path class="s lt" d="${PATCH}"/>
    <circle class="dot" cx="19" cy="18.5" r="1.2"/><circle class="dot" cx="29.2" cy="18.5" r="1.2"/>
    <path class="s ac" d="${MUZZLE}"/>
    <circle class="dot" cx="19.5" cy="34" r="1.1"/><circle class="dot" cx="28.5" cy="34" r="1.1"/></g>`,
  parts: { head: null, earL: "head", earR: "head" },
  face: { part: "head", x: 24.5, y: 18.5, s: 1.2 },
  motion: [
    { verb: "ring", sfx: "moo", part: "head", pivot: [24, 44], style: "swing", amp: 5, cycles: 1, tone: "none" },
    { verb: "ring", sfx: "none", part: "earL", pivot: [15, 17], style: "swing", amp: 18, cycles: 2, tone: "none", delay: 120 },
    { verb: "ring", sfx: "none", part: "earR", pivot: [33, 17], style: "swing", amp: 18, cycles: 2, tone: "none", delay: 180 },
  ],
  pen: { 1: "M7.21 14.67 L8.42 15.58 Q9.63 16.48 11.15 16.56 L13.84 16.7", 2: "M40.79 14.67 L39.58 15.58 Q38.37 16.48 36.85 16.56 L34.16 16.7", 4: "M31.28 24.19 L29.54 17.65 L30.54 10.56", 7: [11.6, 6.2] },
};
