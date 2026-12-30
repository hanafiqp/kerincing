import { solid, gloss } from "./kit.js";
const C = { base: "#FF8FB1", shade: "#E0688E", light: "#FFE0EA", snout: "#F2628E", snoutShade: "#C9416C" };
// Pig face from the front: a wide round head, two broad leaf ears leaning out at the top corners,
// a big oval snout with two nostrils. The snout puffs out on each oink.
const HEAD = "M8 27 C8 18.5 15 13 24 13 C33 13 40 18.5 40 27 C40 35.5 33 41 24 41 C15 41 8 35.5 8 27 Z";
const EAR_L = "M9.5 22.5 C4.8 18 3.8 10.5 6 6.6 Q6.8 5.2 8.4 5.4 C14 6 19.4 9 21.5 14 Z";
const EAR_R = "M38.5 22.5 C43.2 18 44.2 10.5 42 6.6 Q41.2 5.2 39.6 5.4 C34 6 28.6 9 26.5 14 Z";
const SNOUT = "M14.5 31 C14.5 27.2 18.6 25.2 24 25.2 C29.4 25.2 33.5 27.2 33.5 31 C33.5 34.8 29.4 36.8 24 36.8 C18.6 36.8 14.5 34.8 14.5 31 Z";
export default {
  name: "pig", label: "Pig", group: "Pets & farm", story: "Pig nods, snout puffs: oink oink", color: C.base, accent: C.snout,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="head">
    ${solid(EAR_L, C, 1)}${solid(EAR_R, C, 1)}
    <path class="dt" d="M9.6 18 C7.4 14.6 7 11 7.8 8.4 C11.4 8.8 14.6 10.4 16.6 12.6 Z M38.4 18 C40.6 14.6 41 11 40.2 8.4 C36.6 8.8 33.4 10.4 31.4 12.6 Z" fill="${C.shade}"/>
    ${solid(HEAD, C, 1.4)}
    <circle cx="18" cy="22" r="1.8" fill="#3B2A3F"/><circle cx="30" cy="22" r="1.8" fill="#3B2A3F"/>
    <circle class="dt" cx="11.8" cy="27.5" r="2" fill="${C.shade}" opacity=".5"/><circle class="dt" cx="36.2" cy="27.5" r="2" fill="${C.shade}" opacity=".5"/>
    <g data-part="snout">${solid(SNOUT, { base: C.snout, shade: C.snoutShade }, 1)}
      <ellipse cx="20.4" cy="31" rx="1.4" ry="2" fill="${C.snoutShade}"/><ellipse cx="27.6" cy="31" rx="1.4" ry="2" fill="${C.snoutShade}"/></g>
    ${gloss(15, 16.5, 6)}</g>
</svg>`,
  glyph: `
  <g data-part="head"><path d="${EAR_L}"/><path d="${EAR_R}"/>
    <path class="gap" d="${HEAD}"/><path d="${HEAD}"/>
    <circle class="ko" cx="18" cy="22" r="1.9"/><circle class="ko" cx="30" cy="22" r="1.9"/>
    <g data-part="snout"><path class="ko" d="${SNOUT}"/>
      <ellipse cx="20.4" cy="31" rx="1.5" ry="2.1"/><ellipse cx="27.6" cy="31" rx="1.5" ry="2.1"/></g></g>`,
  line: `
  <g data-part="head"><path class="s" d="${EAR_L}"/><path class="s" d="${EAR_R}"/>
    <path class="s" d="${HEAD}"/>
    <circle class="dot" cx="18" cy="22" r="1.2"/><circle class="dot" cx="30" cy="22" r="1.2"/>
    <g data-part="snout"><path class="s ac" d="${SNOUT}"/>
      <circle class="dot" cx="20.4" cy="31" r="1.1"/><circle class="dot" cx="27.6" cy="31" r="1.1"/></g></g>`,
  parts: { head: null, snout: "head" },
  face: { part: "head", x: 24, y: 21.5, s: 1.3 },
  motion: [
    { verb: "ring", part: "head", pivot: [24, 41], style: "swing", amp: 5, cycles: 1, tone: "none", sfx: "none" },
    { verb: "pop", sfx: "oink", part: "snout", scale: 1.22, beats: 2, gap: 90, delay: 60 },
  ],
  pen: { 2: [48.8, 6.8] },
};
