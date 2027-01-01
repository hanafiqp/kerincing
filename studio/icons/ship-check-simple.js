// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "ship-check-simple",
  label: "Ship check simple",
  group: "Rides",
  story: "Ship rocks, check lands",
  color: "#4F7BFF",
  accent: "#2FC274",
  body: "metal",
  size: 9,
  simple: "ship-check",
  line: `<g data-part="base"><path class="s" d="M8.24 29.32 L4.72 20.96 L21 15.68 l16.28 5.28 l-3.52 8.36"/><path d="M10.88 18.76 V9.52 h20.24 V18.76 M21 9.52 V4.68"/><path d="M4.28 36.36 L5.54 36.27 L6.56 36.01 L7.4 35.65 L9.16 34.6 L9.96 34.2 L10.51 34.01 L11.13 33.85 L12.36 33.72 L13.18 33.74 L13.9 33.81 L14.53 33.94 L15.09 34.12 L16.05 34.57 L18.05 35.75 L18.73 36.03 L19.31 36.19 L20.21 36.33 L21.28 36.36 L22.26 36.27 L23.08 36.09"/></g><g data-part="mark"><path class="liq" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M8.24 29.32 L4.72 20.96 L21 15.68 l16.28 5.28 l-3.52 8.36 Z"/><path class="i" d="M10.88 18.76 V9.52 h20.24 V18.76"/><path class="i" d="M21 9.52 V4.68"/><path class="i" d="M4.28 36.36 c4.14 0 4.14 -2.64 8.36 -2.64 s4.14 2.64 8.36 2.64 s4.14 -2.64 8.36 -2.64 s4.14 2.64 8.36 2.64"/></g><path class="gap i" d="M29.5 37 L34.5 42 L43.5 31.5"/><g data-part="mark"><path class="i" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M8.24 29.32 L4.72 20.96 L21 15.68 l16.28 5.28 l-3.52 8.36 Z" fill="#4F7BFF" stroke="#4F7BFF"/><path d="M10.88 18.76 V9.52 h20.24 V18.76" fill="none" stroke="#4F7BFF"/><path d="M21 9.52 V4.68" fill="none" stroke="#4F7BFF"/><path d="M4.28 36.36 c4.14 0 4.14 -2.64 8.36 -2.64 s4.14 2.64 8.36 2.64 s4.14 -2.64 8.36 -2.64 s4.14 2.64 8.36 2.64" fill="none" stroke="#4F7BFF"/></g><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#2FC274"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 5, cycles: 1, tone: "none", sfx: "ship-horn", part: "base"}, {verb: "pop", part: "mark", scale: 1.35, sfx: "success", delay: 150}],
};
