import { solid } from "./kit.js";
// Toggle pair: same track and knob in toggle-on and toggle-off. On = filled track, knob right.
const C = { base: "#2FBF71", shade: "#249156" };
const P = { base: "#FFF6DF", shade: "#E3D3AA" };
const TRACK = "M16.5 11.5 H31.5 A12.5 12.5 0 0 1 44 24 V24 A12.5 12.5 0 0 1 31.5 36.5 H16.5 A12.5 12.5 0 0 1 4 24 V24 A12.5 12.5 0 0 1 16.5 11.5 Z";
const KNOB = "M23.5 24 A8 8 0 1 1 39.5 24 A8 8 0 1 1 23.5 24 Z";
const KNOB_OFF = "M10.1 24 A6.4 6.4 0 1 1 22.9 24 A6.4 6.4 0 1 1 10.1 24 Z";
const HOLE = "M16.5 15 H31.5 A9 9 0 0 1 40.5 24 V24 A9 9 0 0 1 31.5 33 H16.5 A9 9 0 0 1 7.5 24 V24 A9 9 0 0 1 16.5 15 Z";
export default {
  name: "toggle-on", label: "Toggle on", group: "Form controls", story: "Knob flips off, then snaps back on", color: C.base,
  body: "ui", size: 0.6, glass: { back: ["off"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(TRACK, C, 1.4)}
  <g data-part="off" opacity="0"><path d="${TRACK}" fill="${P.shade}"/></g>
  <g data-part="knob"><path d="${KNOB}" fill="${P.base}"/></g>
</svg>`,
  glyph: `
  <path d="${TRACK}"/>
  <g data-part="knob"><path class="ko" d="${KNOB}"/></g>
  <g data-part="off" opacity="0"><path class="lit" d="${HOLE}"/><path d="${KNOB_OFF}"/></g>`,
  line: `
  <path class="s" d="${TRACK}"/>
  <g data-part="off" opacity="0"><path class="s lt" d="${TRACK}"/></g>
  <g data-part="knob"><path class="s lt" d="${KNOB}"/></g>`,
  parts: { off: null, knob: null },
  motion: [
    { verb: "slide", part: "knob", by: [-15, 0], hold: 480, material: "switch", sfx: "stepup" },
    { verb: "light", glow: "off", hold: 360, tone: "none" },
  ],
  pen: { 0: [23, 7.4] },
};
