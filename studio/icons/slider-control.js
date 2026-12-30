import { solid } from "./kit.js";
const C = { base: "#FF5D9E", shade: "#c24778" };
const A = { base: "#FFC933", shade: "#cca129" };
const P = { base: "#FFF6DF", shade: "#E3D3AA" };
const TRACK = "M8.5 29 H39.5 A4.5 4.5 0 0 1 44 33.5 V33.5 A4.5 4.5 0 0 1 39.5 38 H8.5 A4.5 4.5 0 0 1 4 33.5 V33.5 A4.5 4.5 0 0 1 8.5 29 Z";
const FILL = "M8.5 29 H25.5 A4.5 4.5 0 0 1 30 33.5 V33.5 A4.5 4.5 0 0 1 25.5 38 H8.5 A4.5 4.5 0 0 1 4 33.5 V33.5 A4.5 4.5 0 0 1 8.5 29 Z";
const KNOB = "M21 33.5 A8 8 0 1 1 37 33.5 A8 8 0 1 1 21 33.5 Z";
const BUBBLE = "M22.5 5.5 H35.5 A4 4 0 0 1 39.5 9.5 V14 A4 4 0 0 1 35.5 18 H32.5 L29 21.8 L25.5 18 H22.5 A4 4 0 0 1 18.5 14 V9.5 A4 4 0 0 1 22.5 5.5 Z";
export default {
  name: "slider-control", label: "Slider", group: "Form controls", story: "Knob drags down and back with its bubble", color: C.base, accent: "#FFC933",
  body: "ui", size: 0.7, glass: { back: ["knob"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(TRACK, P, 1.4)}
  <g data-part="fill"><path d="${FILL}" fill="${C.base}"/></g>
  <g data-part="knob">${solid(BUBBLE, A, 1.4)}${solid(KNOB, C, 1.4)}</g>
</svg>`,
  glyph: `
  <path class="t1" d="${TRACK}"/>
  <g data-part="fill"><path class="t2" d="${FILL}"/></g>
  <g data-part="knob"><path class="t2" d="${BUBBLE}"/><path class="gap" d="${KNOB}"/><path d="${KNOB}"/></g>`,
  line: `
  <path class="s lt" d="${TRACK}"/>
  <g data-part="fill"><path class="s" d="${FILL}"/></g>
  <g data-part="knob"><path class="s ac" d="${BUBBLE}"/><path class="s" d="${KNOB}"/></g>`,
  parts: { fill: null, knob: null },
  motion: [
    { verb: "open", part: "fill", hinge: [4, 33.5], mode: "fold", axis: "x", fold: 0.42, hold: 300, sfx: "none" },
    { verb: "open", part: "knob", hinge: [24, 24], angle: 0, lift: [-15, 0], hold: 300, sfx: "tune" },
  ],
  pen: { 2: [15.8, 5.6] },
};
