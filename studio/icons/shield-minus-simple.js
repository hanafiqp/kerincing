// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "shield-minus-simple",
  label: "Shield minus simple",
  group: "Access",
  story: "Shield takes a hit, minus slides",
  color: "#6C8CFF",
  body: "metal",
  size: 1.5,
  simple: "shield-minus",
  line: `<g data-part="shield"><path class="s n" d="M23.08 37.49 L21.79 38.13 L20 38.88 L17.34 37.71 L15.68 36.78 L14.5 36.01 L12.32 34.29 L10.42 32.32 L8.82 30.12 L7.74 28.12 L7.05 26.42 L6.54 24.62 L6.2 22.73 L6.05 20.25 L6.05 9.45 L20 4.32 L33.95 9.45 L33.89 21.75 L33.73 23.21 L33.46 24.62 L33.09 25.98 L32.63 27.28 L32.07 28.54 L31.42 29.74 L30.87 30.13 L29.32 30.12 L28.2 30.23 L27.22 30.6 L26.25 31.08 L25.77 31.36 L24.92 32.06 L24.22 32.88 L23.58 34.33 L23.25 35.35 L23.21 36.94 Z"/><path d="M23.08 37.49 L21.57 38.23 L20 38.88 L18.43 38.23 L17.13 37.6 L15.68 36.78 L14.5 36.01 L13.38 35.18 L12.32 34.29 L11.18 33.17 L10.27 32.15 L9.44 31.07 L8.7 29.93 L7.74 28.12 L7.05 26.42 L6.54 24.62 L6.2 22.73 L6.09 21.51 L6.05 20.5 L6.05 9.45 L20 4.32 L33.95 9.45 L33.95 20.5 L33.91 21.51 L33.8 22.73 L33.46 24.62 L32.95 26.42 L32.26 28.12 L31.3 29.93"/></g><g data-part="mark"><path d="M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="shield"><path class="b" d="M20 4.32 L33.95 9.45 V20.25 C33.95 29.25 28.1 35.82 20 38.88 C11.9 35.82 6.05 29.25 6.05 20.25 V9.45 Z"/></g><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="shield"><path d="M20 4.32 L33.95 9.45 V20.25 C33.95 29.25 28.1 35.82 20 38.88 C11.9 35.82 6.05 29.25 6.05 20.25 V9.45 Z" fill="#6C8CFF" stroke="#6C8CFF"/></g><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 36.5 H43.5" fill="none" stroke="#6C8CFF"/></g></g></svg>`,
  parts: {shield: null, mark: null},
  motion: [{verb: "press", part: "shield", depth: 2, sfx: "clink"}, {verb: "slide", part: "mark", by: [-5, 0], hold: 90, sfx: "remove", delay: 150}],
};
