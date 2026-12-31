// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "arrow-curve-down-simple",
  label: "Arrow curve down simple",
  group: "Arrows & navigation",
  story: "Swings downward",
  color: "#FF8A3D",
  body: "ui",
  size: 0.2,
  simple: "arrow-curve-down",
  line: `<g data-part="all"><g data-part="arrow"><path class="liq" d="M6 7 L12.87 7.57 Q18 8 22.5 10.5 L22.88 10.71 Q27 13 29.5 17 Q32 21 32.93 25.63 L34 31"/><path class="liq" d="M34 31 L35.65 42.79 M42.39 28.31 L35.65 42.79 L26.35 30.07"/></g></g>`,
  glyph: `<g data-part="all"><g data-part="arrow"><path class="i o" d="M6 7 L12.87 7.57 Q18 8 22.5 10.5 L22.88 10.71 Q27 13 29.5 17 Q32 21 32.93 25.63 L34 31"/><path class="i o" d="M34 31 L35.65 42.79"/><path class="i o" d="M42.39 28.31 L35.65 42.79 L26.35 30.07"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="all"><g data-part="arrow"><path d="M6 7 L12.87 7.57 Q18 8 22.5 10.5 L22.88 10.71 Q27 13 29.5 17 Q32 21 32.93 25.63 L34 31" fill="none" stroke="#FF8A3D" stroke-width="4.8"/><path d="M34 31 L35.65 42.79" fill="none" stroke="#FF8A3D" stroke-width="4.8"/><path d="M42.39 28.31 L35.65 42.79 L26.35 30.07" fill="none" stroke="#FF8A3D" stroke-width="4.8"/></g></g></g></svg>`,
  parts: {all: null, arrow: "all"},
  motion: [{verb: "ring", part: "all", pivot: [6, 6], amp: -9, cycles: 2, tone: "none", sfx: "fall"}],
};
