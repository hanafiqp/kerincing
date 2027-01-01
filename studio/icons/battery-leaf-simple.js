// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "battery-leaf-simple",
  label: "Battery leaf simple",
  group: "Device states",
  story: "Cells fill up, leaf flutters",
  color: "#84CC16",
  accent: "#2FC274",
  body: "metal",
  size: 0.3,
  simple: "battery-leaf",
  line: `<g data-part="base"><path class="s n" d="M26.75 28.48 L7.31 28.45 L6.35 28.23 L5.89 28.04 L5.46 27.81 L4.69 27.19 L4.07 26.42 L3.84 25.99 L3.51 25.06 L3.43 24.57 L3.43 13.03 L3.51 12.54 L3.84 11.61 L4.07 11.18 L4.69 10.41 L5.06 10.08 L5.89 9.56 L6.82 9.23 L7.8 9.12 L30.24 9.12 L30.73 9.15 L31.69 9.37 L32.58 9.79 L33.35 10.41 L33.97 11.18 L34.2 11.61 L34.39 12.07 L34.61 13.03 L34.64 23.6 L34.29 23.86 L31.5 25.04 L31.2 25.28 L30.54 25.6 L30.26 25.86 L28.73 26.85 L28.51 27.15 L27.18 28.38 Z"/><path d="M27 28.48 L7.55 28.47 L6.82 28.37 L6.12 28.15 L5.46 27.81 L4.87 27.36 L4.36 26.82 L3.84 25.99 L3.57 25.3 L3.43 24.57 L3.41 13.27 L3.57 12.3 L3.95 11.39 L4.36 10.78 L4.69 10.41 L5.46 9.79 L5.89 9.56 L6.58 9.29 L7.31 9.15 L7.8 9.12 L30.24 9.12 L31.22 9.23 L32.15 9.56 L32.58 9.79 L33.17 10.24 L33.83 10.97 L34.31 11.84 L34.58 12.78 L34.64 13.52 L34.64 23.59 M39.04 16.16 L39.04 21.44"/><path d="M10.88 16.16 V21.44"/><path d="M19.02 16.16 V21.44"/><path d="M27.16 16.16 V21.44"/></g><g data-part="mark"><path class="s ac" d="M30.4 42.6 C27.6 33 34 28.8 44.2 28.8 C44.8 39 40 45.2 30.4 42.6 Z"/><path class="liq" d="M28.4 45 L36.8 36.4"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M7.8 9.12 H30.24 A4.4 4.4 0 0 1 34.64 13.52 V24.08 A4.4 4.4 0 0 1 30.24 28.48 H7.8 A4.4 4.4 0 0 1 3.4 24.08 V13.52 A4.4 4.4 0 0 1 7.8 9.12 Z"/><path class="i" d="M39.04 16.16 V21.44"/><path class="ko i" d="M10.88 16.16 V21.44"/><path class="ko i" d="M19.02 16.16 V21.44"/><path class="ko i" d="M27.16 16.16 V21.44"/></g><path class="gap b" d="M30.4 42.6 C27.6 33 34 28.8 44.2 28.8 C44.8 39 40 45.2 30.4 42.6 Z"/><path class="gap i" d="M28.4 45 L36.8 36.4"/><g data-part="mark"><path class="i" d="M30.4 42.6 C27.6 33 34 28.8 44.2 28.8 C44.8 39 40 45.2 30.4 42.6 Z"/><path class="i" d="M28.4 45 L36.8 36.4"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M7.8 9.12 H30.24 A4.4 4.4 0 0 1 34.64 13.52 V24.08 A4.4 4.4 0 0 1 30.24 28.48 H7.8 A4.4 4.4 0 0 1 3.4 24.08 V13.52 A4.4 4.4 0 0 1 7.8 9.12 Z" fill="#84CC16" stroke="#84CC16"/><path d="M39.04 16.16 V21.44" fill="none" stroke="#84CC16"/><path d="M10.88 16.16 V21.44" fill="none" stroke="#fff"/><path d="M19.02 16.16 V21.44" fill="none" stroke="#fff"/><path d="M27.16 16.16 V21.44" fill="none" stroke="#fff"/></g><path d="M30.4 42.6 C27.6 33 34 28.8 44.2 28.8 C44.8 39 40 45.2 30.4 42.6 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M28.4 45 L36.8 36.4" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M30.4 42.6 C27.6 33 34 28.8 44.2 28.8 C44.8 39 40 45.2 30.4 42.6 Z" fill="none" stroke="#2FC274"/><path d="M28.4 45 L36.8 36.4" fill="none" stroke="#2FC274"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, 2], hold: 50, sfx: "charge", part: "base"}, {part: "mark", verb: "ring", pivot: [36.5, 36.5], amp: 14, cycles: 2, tone: "none", sfx: "flap", delay: 150}],
};
