import { solid, gloss } from "./kit.js";
const C = { base: "#38BDF8", shade: "#1597D6", light: "#E0F4FF", accent: "#4F86F7", accentShade: "#2F63D6" };
// Paper plane flying up-right: the big top wing, and the folded keel + far wing underneath (accent).
const WING = "M42 6 L6 20.5 Q4.3 21.3 6 22.2 L16.5 27.5 Z";
const KEEL = "M42 6 L16.5 27.5 L20.3 39.6 Q21 41.4 22.3 40 L27.5 33.5 L36 38.2 Q37.7 39.1 38.1 37.2 Z";
export default {
  name: "send-plane", label: "Send", group: "Communication", story: "Paper plane darts off with a swoosh", color: C.base, accent: C.accent,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="trail" opacity="0" fill="none" stroke="${C.shade}" stroke-width="2.4" stroke-linecap="round"><path d="M5 31 H11"/><path d="M8 37.5 H14"/></g>
  <g data-part="plane">${solid(KEEL, { base: C.accent, shade: C.accentShade }, 1.4)}
    <path class="dt" d="M41 7.5 L28 32" fill="none" stroke="${C.accentShade}" stroke-width="1.6" stroke-linecap="round"/>
    ${solid(WING, C, 1.2)}</g>
</svg>`,
  glyph: `
  <g data-part="trail" opacity="0"><rect x="4" y="29.8" width="8" height="2.4" rx="1.2"/><rect x="7" y="36.3" width="8" height="2.4" rx="1.2"/></g>
  <g data-part="plane"><path d="${KEEL}"/><path class="gap" d="${WING}"/><path d="${WING}"/></g>`,
  line: `
  <g data-part="trail" opacity="0"><path d="M5 31 H11"/><path d="M8 37.5 H14"/></g>
  <g data-part="plane"><path class="s ac" d="${KEEL}"/><path class="s" d="${WING}"/></g>`,
  parts: { trail: null, plane: null },
  motion: [
    { verb: "slide", sfx: "swoosh", part: "plane", by: [6, -6], hold: 220, material: "whoosh" },
    { verb: "light", sfx: "none", glow: "trail", hold: 250, tone: "none", delay: 60 },
  ],
  pen: { 2: [83.6, 7.1], 3: [12.8, 6.3] },
};
