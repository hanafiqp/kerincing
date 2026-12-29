import { solid, gloss } from "./kit.js";
const C = { base: "#FF8FB1", shade: "#E0688E", light: "#FFE0EA", snout: "#F2628E", snoutShade: "#C9416C" };
// Pig face from the front: a wide round head, two ears flopping forward at the top corners,
// a big oval snout with two nostrils. The snout puffs out on each oink.
const HEAD = "M8 27 C8 18.5 15 13 24 13 C33 13 40 18.5 40 27 C40 35.5 33 41 24 41 C15 41 8 35.5 8 27 Z";
const EAR_L = "M11.8 18.5 L8.8 6.6 Q8.6 5 10.1 5.6 L21 11.8 Z";
const EAR_R = "M36.2 18.5 L39.2 6.6 Q39.4 5 37.9 5.6 L27 11.8 Z";
const SNOUT = "M16.5 30.5 C16.5 27.2 19.8 25.5 24 25.5 C28.2 25.5 31.5 27.2 31.5 30.5 C31.5 33.8 28.2 35.5 24 35.5 C19.8 35.5 16.5 33.8 16.5 30.5 Z";
export default {
  name: "pig", label: "Pig", group: "Pets & farm", story: "Pig nods, snout puffs: oink oink", color: C.base, accent: C.snout,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="head">
    ${solid(EAR_L, C, 1)}${solid(EAR_R, C, 1)}
    <path class="dt" d="M12.8 15.5 L11 8.6 L18 12.6 Z M35.2 15.5 L37 8.6 L30 12.6 Z" fill="${C.shade}"/>
    ${solid(HEAD, C, 1.4)}
    <circle cx="18" cy="22" r="1.8" fill="#3B2A3F"/><circle cx="30" cy="22" r="1.8" fill="#3B2A3F"/>
    <circle class="dt" cx="13" cy="29" r="2.2" fill="${C.shade}" opacity=".5"/><circle class="dt" cx="35" cy="29" r="2.2" fill="${C.shade}" opacity=".5"/>
    <g data-part="snout">${solid(SNOUT, { base: C.snout, shade: C.snoutShade }, 1)}
      <ellipse cx="21.2" cy="30.5" rx="1.4" ry="2" fill="${C.snoutShade}"/><ellipse cx="26.8" cy="30.5" rx="1.4" ry="2" fill="${C.snoutShade}"/></g>
    ${gloss(15, 16.5, 6)}</g>
</svg>`,
  glyph: `
  <g data-part="head"><path d="${EAR_L}"/><path d="${EAR_R}"/>
    <path class="gap" d="${HEAD}"/><path d="${HEAD}"/>
    <circle class="ko" cx="18" cy="22" r="1.9"/><circle class="ko" cx="30" cy="22" r="1.9"/>
    <g data-part="snout"><path class="ko" d="${SNOUT}"/>
      <ellipse cx="21.2" cy="30.5" rx="1.5" ry="2.1"/><ellipse cx="26.8" cy="30.5" rx="1.5" ry="2.1"/></g></g>`,
  line: `
  <g data-part="head"><path class="s" d="${EAR_L}"/><path class="s" d="${EAR_R}"/>
    <path class="s" d="${HEAD}"/>
    <circle class="dot" cx="18" cy="22" r="1.2"/><circle class="dot" cx="30" cy="22" r="1.2"/>
    <g data-part="snout"><path class="s ac" d="${SNOUT}"/>
      <circle class="dot" cx="21.2" cy="30.5" r="1.1"/><circle class="dot" cx="26.8" cy="30.5" r="1.1"/></g></g>`,
  parts: { head: null, snout: "head" },
  face: { part: "head", x: 24, y: 21.5, s: 1.3 },
  motion: [
    { verb: "ring", part: "head", pivot: [24, 41], style: "swing", amp: 5, cycles: 1, tone: "none", sfx: "none" },
    { verb: "pop", sfx: "oink", part: "snout", scale: 1.22, beats: 2, gap: 90, delay: 60 },
  ],
};
