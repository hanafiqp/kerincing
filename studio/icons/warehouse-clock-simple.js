// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "warehouse-clock-simple",
  label: "Warehouse clock simple",
  group: "Building actions",
  story: "Shutter moves, hands tick",
  color: "#7C8DB5",
  accent: "#B98CFF",
  body: "metal",
  size: 7,
  simple: "warehouse-clock",
  line: `<g data-part="base"><path class="s n" d="M19.76 38.2 L3.84 38.2 L3.84 17.08 L21 7.4 L38.16 17.08 L38.16 19.54 L36.87 19.81 L34.45 19.71 L33.24 19.8 L30.87 20.27 L28.6 21.1 L27.52 21.65 L25.51 23 L24.59 23.79 L23.73 24.65 L22.24 26.55 L21.07 28.67 L20.61 29.79 L20.25 30.95 L19.79 33.32 L19.71 34.53 L19.82 36.95 Z"/><path d="M3.84 38.2 L3.84 17.08 L21 7.4 L38.16 17.08 L38.16 19.81 M11.76 38.2 L11.76 23.24 L25 23.24"/><path d="M11.76 30.72 L20 30.72"/></g><g data-part="mark"><path class="s ac" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><g data-part="hands"><path d="M35 30.8 V35.4 L38 37.4"/></g></g>`,
  glyph: `<g data-part="base"><path class="b" d="M3.84 38.2 V17.08 L21 7.4 L38.16 17.08 V38.2 Z"/><path class="ko i" d="M11.76 38.2 V23.24 H30.24 V38.2"/><path class="ko i" d="M11.76 30.72 H30.24"/></g><path class="gap b" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><path class="gap i" d="M35 30.8 V35.4 L38 37.4"/><g data-part="mark"><path class="i" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><g data-part="hands"><path class="i" d="M35 30.8 V35.4 L38 37.4"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M3.84 38.2 V17.08 L21 7.4 L38.16 17.08 V38.2 Z" fill="#7C8DB5" stroke="#7C8DB5"/><path d="M11.76 38.2 V23.24 H30.24 V38.2" fill="none" stroke="#fff"/><path d="M11.76 30.72 H30.24" fill="none" stroke="#fff"/></g><path d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M35 30.8 V35.4 L38 37.4" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z" fill="none" stroke="#B98CFF"/><g data-part="hands"><path d="M35 30.8 V35.4 L38 37.4" fill="none" stroke="#B98CFF"/></g></g></g></svg>`,
  parts: {base: null, mark: null, hands: "mark"},
  motion: [{verb: "press", depth: 1.4, sfx: "latch", part: "base"}, {verb: "spin", part: "hands", pivot: [36.5, 36.5], style: "tick", step: 90, steps: 4, delay: 50}],
};
