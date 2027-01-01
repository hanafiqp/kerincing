// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "battery-heart-simple",
  label: "Battery heart simple",
  group: "Device states",
  story: "Cells fill up, heart beats",
  color: "#84CC16",
  accent: "#FF5C93",
  body: "metal",
  size: 0.3,
  simple: "battery-heart",
  line: `<g data-part="base"><path class="s n" d="M25.25 28.48 L7.31 28.45 L6.35 28.23 L5.89 28.04 L5.46 27.81 L4.69 27.19 L4.07 26.42 L3.84 25.99 L3.51 25.06 L3.43 24.57 L3.43 13.03 L3.51 12.54 L3.84 11.61 L4.07 11.18 L4.69 10.41 L5.06 10.08 L5.89 9.56 L6.82 9.23 L7.8 9.12 L30.24 9.12 L30.73 9.15 L31.69 9.37 L32.58 9.79 L33.35 10.41 L33.97 11.18 L34.2 11.61 L34.39 12.07 L34.61 13.03 L34.61 24.57 L34.27 24.92 L33.07 24.88 L32.69 24.98 L31.06 25.16 L29.11 25.85 L28.36 26.23 L27.7 26.73 L27.31 26.92 L26.11 28.09 L25.75 28.34 Z"/><path d="M25.5 28.48 L7.55 28.47 L6.58 28.31 L5.89 28.04 L5.25 27.67 L4.69 27.19 L4.21 26.63 L3.84 25.99 L3.57 25.3 L3.43 24.57 L3.41 13.27 L3.51 12.54 L3.65 12.07 L3.95 11.39 L4.21 10.97 L4.69 10.41 L5.06 10.08 L5.67 9.67 L6.12 9.45 L7.06 9.18 L7.8 9.12 L30.24 9.12 L30.73 9.15 L31.46 9.29 L32.37 9.67 L33.17 10.24 L33.83 10.97 L34.31 11.84 L34.58 12.78 L34.64 13.52 L34.64 24.08 L34.58 24.82 M39.04 16.16 L39.04 21.44"/><path d="M10.88 16.16 V21.44"/><path d="M19.02 16.16 V21.44"/><path d="M27.16 16.16 V21.44"/></g><g data-part="mark"><path class="s ac" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M7.8 9.12 H30.24 A4.4 4.4 0 0 1 34.64 13.52 V24.08 A4.4 4.4 0 0 1 30.24 28.48 H7.8 A4.4 4.4 0 0 1 3.4 24.08 V13.52 A4.4 4.4 0 0 1 7.8 9.12 Z"/><path class="i" d="M39.04 16.16 V21.44"/><path class="ko i" d="M10.88 16.16 V21.44"/><path class="ko i" d="M19.02 16.16 V21.44"/><path class="ko i" d="M27.16 16.16 V21.44"/></g><path class="gap b" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/><g data-part="mark"><path class="i" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M7.8 9.12 H30.24 A4.4 4.4 0 0 1 34.64 13.52 V24.08 A4.4 4.4 0 0 1 30.24 28.48 H7.8 A4.4 4.4 0 0 1 3.4 24.08 V13.52 A4.4 4.4 0 0 1 7.8 9.12 Z" fill="#84CC16" stroke="#84CC16"/><path d="M39.04 16.16 V21.44" fill="none" stroke="#84CC16"/><path d="M10.88 16.16 V21.44" fill="none" stroke="#fff"/><path d="M19.02 16.16 V21.44" fill="none" stroke="#fff"/><path d="M27.16 16.16 V21.44" fill="none" stroke="#fff"/></g><path d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z" fill="none" stroke="#FF5C93"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, 2], hold: 50, sfx: "charge", part: "base"}, {verb: "pop", part: "mark", scale: 1.28, beats: 2, gap: 190, tone: "beat", delay: 150}],
};
