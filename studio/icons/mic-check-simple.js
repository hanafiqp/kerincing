// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "mic-check-simple",
  label: "Mic check simple",
  group: "Media controls",
  story: "Mic drops, check lands",
  color: "#6E7BFF",
  accent: "#2FC274",
  body: "metal",
  size: 0.8,
  simple: "mic-check",
  line: `<g data-part="head"><path class="s" d="M19 5.02 H19 A6.44 6.44 0 0 1 25.44 11.46 V20.66 A6.44 6.44 0 0 1 19 27.1 H19 A6.44 6.44 0 0 1 12.56 20.66 V11.46 A6.44 6.44 0 0 1 19 5.02 Z"/><path d="M5.2 20.66 L5.31 22.4 L5.64 24.11 L6.18 25.77 L6.81 27.12 L7.72 28.61 L8.65 29.78 L9.88 31.01 L11.26 32.08 L12.76 32.97 L14.36 33.66 L16.03 34.14 L17.51 34.38 L19.25 34.46 L20.99 34.32 L22.69 33.96 L24.11 33.48 M28.49 30.68 L29.35 29.78 L30.28 28.61 L30.95 27.56 L31.63 26.23 L32.16 24.83 L32.53 23.38 L32.72 22.15 L32.8 20.66 M19 34.46 L19 39.98"/></g><g data-part="mark"><path class="liq" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  glyph: `<g data-part="head"><path class="b" d="M19 5.02 H19 A6.44 6.44 0 0 1 25.44 11.46 V20.66 A6.44 6.44 0 0 1 19 27.1 H19 A6.44 6.44 0 0 1 12.56 20.66 V11.46 A6.44 6.44 0 0 1 19 5.02 Z"/><path class="i" d="M5.2 20.66 A13.8 13.8 0 0 0 32.8 20.66"/><path class="i" d="M19 34.46 V39.98"/></g><path class="gap i" d="M29.5 37 L34.5 42 L43.5 31.5"/><g data-part="mark"><path class="i" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="head"><path d="M19 5.02 H19 A6.44 6.44 0 0 1 25.44 11.46 V20.66 A6.44 6.44 0 0 1 19 27.1 H19 A6.44 6.44 0 0 1 12.56 20.66 V11.46 A6.44 6.44 0 0 1 19 5.02 Z" fill="#6E7BFF" stroke="#6E7BFF"/><path d="M5.2 20.66 A13.8 13.8 0 0 0 32.8 20.66" fill="none" stroke="#6E7BFF"/><path d="M19 34.46 V39.98" fill="none" stroke="#6E7BFF"/></g><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#2FC274"/></g></g></svg>`,
  parts: {head: null, mark: null},
  motion: [{verb: "press", part: "head", depth: 2, sfx: "click"}, {verb: "pop", part: "mark", scale: 1.35, sfx: "success", delay: 150}],
};
