// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "mic-minus-simple",
  label: "Mic minus simple",
  group: "Sound actions",
  story: "Mic drops, minus slides",
  color: "#6E7BFF",
  accent: "#FF8F4A",
  body: "metal",
  size: 0.8,
  simple: "mic-minus",
  line: `<g data-part="head"><path class="s" d="M19 5.02 H19 A6.44 6.44 0 0 1 25.44 11.46 V20.66 A6.44 6.44 0 0 1 19 27.1 H19 A6.44 6.44 0 0 1 12.56 20.66 V11.46 A6.44 6.44 0 0 1 19 5.02 Z"/><path d="M5.2 20.66 L5.28 22.15 L5.58 23.87 L6 25.3 L6.69 26.9 L7.58 28.4 L8.65 29.78 L9.69 30.85 L11.05 31.94 L12.32 32.73 L13.89 33.48 L15.55 34.02 L17.01 34.32 L18.75 34.46 L20.24 34.4 L21.97 34.14 L23.64 33.66 M29.19 29.97 L29.99 29.01 L30.69 27.99 L31.31 26.9 L31.82 25.77 L32.23 24.59 L32.53 23.38 L32.72 22.15 L32.8 20.66 M19 34.46 L19 39.98"/></g><g data-part="mark"><path class="liq" d="M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="head"><path class="b" d="M19 5.02 H19 A6.44 6.44 0 0 1 25.44 11.46 V20.66 A6.44 6.44 0 0 1 19 27.1 H19 A6.44 6.44 0 0 1 12.56 20.66 V11.46 A6.44 6.44 0 0 1 19 5.02 Z"/><path class="i" d="M5.2 20.66 A13.8 13.8 0 0 0 32.8 20.66"/><path class="i" d="M19 34.46 V39.98"/></g><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="head"><path d="M19 5.02 H19 A6.44 6.44 0 0 1 25.44 11.46 V20.66 A6.44 6.44 0 0 1 19 27.1 H19 A6.44 6.44 0 0 1 12.56 20.66 V11.46 A6.44 6.44 0 0 1 19 5.02 Z" fill="#6E7BFF" stroke="#6E7BFF"/><path d="M5.2 20.66 A13.8 13.8 0 0 0 32.8 20.66" fill="none" stroke="#6E7BFF"/><path d="M19 34.46 V39.98" fill="none" stroke="#6E7BFF"/></g><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 36.5 H43.5" fill="none" stroke="#FF8F4A"/></g></g></svg>`,
  parts: {head: null, mark: null},
  motion: [{verb: "press", part: "head", depth: 2, sfx: "click"}, {verb: "slide", part: "mark", by: [-4, 0], hold: 90, sfx: "remove", delay: 150}],
};
