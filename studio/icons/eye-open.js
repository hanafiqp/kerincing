import { solid } from "./kit.js";
const C = { base: "#0EA5E9", shade: "#0B7FB5", light: "#E0F4FF", pupil: "#0B3A5C" };
// The "show password" eye: an open almond eye with iris and pupil.
// It blinks once, then glances to the side and back with a click.
const disc = (cx, cy, r) => `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
const EYE = "M5.2 22.4 C10.8 14.6 17 11 24 11 C31 11 37.2 14.6 42.8 22.4 A2.8 2.8 0 0 1 42.8 25.6 C37.2 33.4 31 37 24 37 C17 37 10.8 33.4 5.2 25.6 A2.8 2.8 0 0 1 5.2 22.4 Z";
const IRIS = disc(24, 24, 6.5);
const INNER = "M8.6 24 C13.4 17.2 18.4 14.2 24 14.2 C29.6 14.2 34.6 17.2 39.4 24 C34.6 30.8 29.6 33.8 24 33.8 C18.4 33.8 13.4 30.8 8.6 24 Z";
const PUPIL = disc(24, 24, 3);
export default {
  name: "eye-open", label: "Show (eye open)", group: "Security", story: "Eye blinks, then glances aside", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="eye">${solid(EYE, C, 1.6)}
    <path d="${INNER}" fill="${C.light}"/>
    <g data-part="iris"><path d="${IRIS}" fill="${C.base}"/><path d="${PUPIL}" fill="${C.pupil}"/><circle cx="21.8" cy="21.6" r="1.4" fill="#fff" opacity=".8"/></g></g>
</svg>`,
  glyph: `
  <g data-part="eye"><path d="${EYE}"/>
    <path class="ko" d="${INNER}"/>
    <g data-part="iris"><path d="${IRIS}"/><circle class="ko" cx="24" cy="24" r="2.6"/></g></g>`,
  line: `
  <g data-part="eye"><path class="s" d="${EYE}"/><path class="s lt" d="${INNER}"/>
    <g data-part="iris"><path class="s" d="${IRIS}"/><circle class="dot" cx="24" cy="24" r="2.4"/></g></g>`,
  parts: { eye: null, iris: "eye" },
  motion: [
    { verb: "open", sfx: "none", part: "eye", hinge: [24, 24], mode: "fold", fold: 0.08, hold: 60, material: "soft" },
    { verb: "slide", part: "iris", by: [4, 0], hold: 320, material: "switch", delay: 520 },
  ],
  pen: { 0: [36.2, 6.9], 1: 0 },
};
