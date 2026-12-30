import { solid } from "./kit.js";
// Toggle pair: same track and knob in toggle-on and toggle-off. Off = empty track, knob left.
const C = { base: "#FF6B6B", shade: "#c25151" };
const P = { base: "#FFF6DF", shade: "#E3D3AA" };
const TRACK = "M16.5 11.5 H31.5 A12.5 12.5 0 0 1 44 24 V24 A12.5 12.5 0 0 1 31.5 36.5 H16.5 A12.5 12.5 0 0 1 4 24 V24 A12.5 12.5 0 0 1 16.5 11.5 Z";
const RING = "M16.5 11.5 H31.5 A12.5 12.5 0 0 1 44 24 V24 A12.5 12.5 0 0 1 31.5 36.5 H16.5 A12.5 12.5 0 0 1 4 24 V24 A12.5 12.5 0 0 1 16.5 11.5 Z M17.5 15 H30.5 A10 10 0 0 1 40.5 25 V23 A10 10 0 0 1 30.5 33 H17.5 A10 10 0 0 1 7.5 23 V25 A10 10 0 0 1 17.5 15 Z";
const KNOB = "M8.5 24 A8 8 0 1 1 24.5 24 A8 8 0 1 1 8.5 24 Z";
const KNOB_G = "M10.1 24 A6.4 6.4 0 1 1 22.9 24 A6.4 6.4 0 1 1 10.1 24 Z";
const KNOB_ON = "M23.5 24 A8 8 0 1 1 39.5 24 A8 8 0 1 1 23.5 24 Z";
export default {
  name: "toggle-off", label: "Toggle off", group: "Form controls", story: "Knob flips on, then falls back off", color: C.base,
  body: "ui", size: 0.75, glass: { back: ["knob", "on"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(TRACK, P, 1.4)}
  <g data-part="on" opacity="0"><path d="${TRACK}" fill="${C.base}"/></g>
  <g data-part="knob"><path d="${KNOB}" fill="${C.base}"/></g>
</svg>`,
  glyph: `
  <path fill-rule="evenodd" d="${RING}"/>
  <g data-part="knob"><path d="${KNOB_G}"/></g>
  <g data-part="on" opacity="0"><path d="${TRACK}"/><path class="ko" d="${KNOB_ON}"/></g>`,
  line: `
  <path class="s lt" d="${TRACK}"/>
  <g data-part="on" opacity="0"><path class="s" d="${TRACK}"/></g>
  <g data-part="knob"><path class="s" d="${KNOB}"/></g>`,
  parts: { on: null, knob: null },
  motion: [
    { verb: "slide", part: "knob", by: [15, 0], hold: 480, material: "switch", sfx: "stepdown" },
    { verb: "light", glow: "on", hold: 360, tone: "none" },
  ],
  pen: { 0: [23, 7.4] },
};
