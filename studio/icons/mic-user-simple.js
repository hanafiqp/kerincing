// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "mic-user-simple",
  label: "Mic user simple",
  group: "Sound actions",
  story: "Gets pressed",
  color: "#6E7BFF",
  accent: "#20C997",
  body: "metal",
  size: 0.8,
  simple: "mic-user",
  line: `<g data-part="head"><path class="s" d="M19 5.02 H19 A6.44 6.44 0 0 1 25.44 11.46 V20.66 A6.44 6.44 0 0 1 19 27.1 H19 A6.44 6.44 0 0 1 12.56 20.66 V11.46 A6.44 6.44 0 0 1 19 5.02 Z"/><path d="M5.2 20.66 L5.31 22.4 L5.64 24.11 L5.92 25.07 L6.27 26 L7.05 27.56 L8.01 29.01 L8.65 29.78 L9.33 30.51 L10.65 31.65 L11.46 32.22 L12.32 32.73 L13.89 33.48 L15.55 34.02 L16.52 34.24 L17.51 34.38 L19.25 34.46 L20.99 34.32 L22.69 33.96 L23.64 33.66 L24.57 33.29 L26.11 32.48 M19 34.46 L19 39.98"/></g><g data-part="mark"><path class="s ac" d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z"/><path class="liq" d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5"/></g>`,
  glyph: `<g data-part="head"><path class="b" d="M19 5.02 H19 A6.44 6.44 0 0 1 25.44 11.46 V20.66 A6.44 6.44 0 0 1 19 27.1 H19 A6.44 6.44 0 0 1 12.56 20.66 V11.46 A6.44 6.44 0 0 1 19 5.02 Z"/><path class="i" d="M5.2 20.66 A13.8 13.8 0 0 0 32.8 20.66"/><path class="i" d="M19 34.46 V39.98"/></g><path class="gap b" d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z"/><path class="gap i" d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5"/><g data-part="mark"><path class="i" d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z"/><path class="i" d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="head"><path d="M19 5.02 H19 A6.44 6.44 0 0 1 25.44 11.46 V20.66 A6.44 6.44 0 0 1 19 27.1 H19 A6.44 6.44 0 0 1 12.56 20.66 V11.46 A6.44 6.44 0 0 1 19 5.02 Z" fill="#6E7BFF" stroke="#6E7BFF"/><path d="M5.2 20.66 A13.8 13.8 0 0 0 32.8 20.66" fill="none" stroke="#6E7BFF"/><path d="M19 34.46 V39.98" fill="none" stroke="#6E7BFF"/></g><path d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z" fill="none" stroke="#20C997"/><path d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5" fill="none" stroke="#20C997"/></g></g></svg>`,
  parts: {head: null, mark: null},
  motion: [{verb: "press", part: "head", depth: 2, sfx: "click"}],
};
