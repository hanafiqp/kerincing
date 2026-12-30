import { solid } from "./kit.js";
const C = { base: "#FF5C8A", shade: "#D63B68", light: "#FFF8E8" };
const A = { base: "#34C96B", shade: "#22994D" };
// A flag that carries a switch: the feature is on.
const POLE = "M11 7.5 L11 40.5 A3 3 0 0 1 5 40.5 L5 7.5 A3 3 0 0 1 11 7.5 Z";
const FLAG = "M8 7 H41 A3 3 0 0 1 44 10 V28 A3 3 0 0 1 41 31 H8 Z";
const TRACK = "M22.5 12 H31.5 A7 7 0 0 1 38.5 19 V19 A7 7 0 0 1 31.5 26 H22.5 A7 7 0 0 1 15.5 19 V19 A7 7 0 0 1 22.5 12 Z";
const RING = TRACK + " M22.5 14.4 A4.6 4.6 0 0 0 22.5 23.6 H31.5 A4.6 4.6 0 0 0 31.5 14.4 Z"; // one-color drawing: the switch as a ring
const KNOB = "M26.9 19 A4.6 4.6 0 1 0 36.1 19 A4.6 4.6 0 1 0 26.9 19 Z";
export default {
  name: "feature-flag", label: "Feature flag", group: "Build & deploy", story: "Switch on the flag flips off, on", color: C.base, accent: A.base,
  body: "cloth", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="flag">${solid(FLAG, C, 1.6)}<path d="${TRACK}" fill="${C.light}"/>
    <g data-part="knob"><path d="${KNOB}" fill="${A.base}"/></g></g>
  <path d="${POLE}" fill="${C.shade}"/>
</svg>`,
  glyph: `
  <g data-part="flag"><path d="${FLAG}"/><path class="ko" d="${RING}" fill-rule="evenodd"/>
    <circle data-part="knob" class="ko" cx="31.5" cy="19" r="3.2"/></g>
  <path class="gap" d="${POLE}"/><path d="${POLE}"/>`,
  line: `
  <g data-part="flag"><path class="s" d="${FLAG}"/><path class="s lt" d="${TRACK}"/>
    <path data-part="knob" class="s ac" d="${KNOB}"/></g>
  <path class="s lt" d="${POLE}"/>`,
  parts: { flag: null, knob: "flag" },
  motion: [
    { verb: "slide", part: "knob", by: [-9, 0], hold: 260, material: "switch" },
    { verb: "ring", part: "flag", pivot: [8, 19], amp: 4, cycles: 1, tone: "none", sfx: "none", delay: 380 },
  ],
  pen: { 0: [39.2, 7.4], 3: "M8 42.2 L8 5.8" },
};
