import { solid, gloss } from "./kit.js";
const C = { base: "#5CCB5F", shade: "#3A9F3F", light: "#E2F8D8", dark: "#24342A" };
// Frog seen from the front, sitting: a wide head with two eye bumps on top, splayed legs below, a throat sac under the grin.
const disc = (cx, cy, r) => `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
const BUMPS = disc(15, 13.5, 6) + " " + disc(33, 13.5, 6);
const HEAD = "M7 24 A17 10 0 0 1 41 24 A17 10 0 0 1 7 24 Z";
const LEGS = "M5 42 C5 36 9 32 15 32 H33 C39 32 43 36 43 42 A1.5 1.5 0 0 1 41.5 43.5 H6.5 A1.5 1.5 0 0 1 5 42 Z";
const EYES = disc(15, 13, 3.4) + " " + disc(33, 13, 3.4);
const SAC = "M19 34 A5 3.2 0 0 1 29 34 A5 3.2 0 0 1 19 34 Z";
export default {
  name: "frog", label: "Frog", group: "Animals", story: "Throat sac puffs twice: croak", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(LEGS, C, 0)}
  <path class="dt" d="M9 41 V43.5 M13 40 V43.5 M35 40 V43.5 M39 41 V43.5" stroke="${C.shade}" stroke-width="1.6" stroke-linecap="round"/>
  ${solid(BUMPS, C, 0)}
  ${solid(HEAD, C, 1.4)}
  <path d="${EYES}" fill="${C.light}"/>
  <circle cx="15" cy="13.5" r="1.8" fill="${C.dark}"/><circle cx="33" cy="13.5" r="1.8" fill="${C.dark}"/>
  <path d="M15 25.5 Q24 31.5 33 25.5" fill="none" stroke="${C.shade}" stroke-width="2" stroke-linecap="round"/>
  <circle class="dt" cx="12" cy="22" r="1.6" fill="#FF8FA3" opacity=".5"/><circle class="dt" cx="36" cy="22" r="1.6" fill="#FF8FA3" opacity=".5"/>
  <g data-part="sac"><path d="${SAC}" fill="${C.light}"/></g>
  ${gloss(16, 17.5, 6)}
</svg>`,
  glyph: `
  <path d="${LEGS}"/><path d="${BUMPS}"/>
  <path class="gap" d="${HEAD}"/><path d="${HEAD}"/>
  <path class="ko" d="${EYES}"/><circle cx="15" cy="13.5" r="1.8"/><circle cx="33" cy="13.5" r="1.8"/>
  <path class="ko" d="M14.5 25 Q24 32 33.5 25 Q24 29.5 14.5 25 Z"/>
  <g data-part="sac"><path class="gap" d="${SAC}"/><path d="${SAC}"/></g>`,
  line: `
  <path class="s" d="${LEGS}"/><path class="s" d="${BUMPS}"/>
  <path class="s" d="${HEAD}"/>
  <path class="s lt" d="${EYES}"/><circle class="dot" cx="15" cy="13.5" r="1.2"/><circle class="dot" cx="33" cy="13.5" r="1.2"/>
  <path d="M16 26 Q24 30.5 32 26"/>
  <g data-part="sac"><path class="s lt" d="${SAC}"/></g>`,
  parts: { sac: null },
  face: { x: 24, y: 13.5, s: 3.6 },
  motion: [{ verb: "pop", sfx: "croak", part: "sac", scale: 1.6, beats: 2, gap: 140, tone: "pop" }],
  pen: { 2: [41, 6.3], 7: "M20.42 34.69 L22.17 34.35 Q23.91 34 25.66 34.31 L27.6 34.65" },
};
