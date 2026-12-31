// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "shield-download-simple",
  label: "Shield download simple",
  group: "Locks & keys",
  story: "Shield takes a hit, arrow drops in",
  color: "#6C8CFF",
  body: "metal",
  size: 1.5,
  simple: "shield-download",
  line: `<g data-part="shield"><path class="s n" d="M25.5 36.01 L23.08 37.49 L21.79 38.13 L20 38.88 L18.21 38.13 L16.92 37.49 L15.28 36.53 L14.12 35.74 L12.67 34.59 L11.66 33.66 L10.42 32.32 L9.58 31.25 L8.36 29.34 L7.37 27.28 L6.65 25.08 L6.27 23.21 L6.06 20.76 L6.05 9.45 L20 4.32 L33.95 9.45 L33.93 21.26 L33.28 22.17 L32.57 22.56 L31.4 23.83 L30.56 25.34 L29.99 26.89 L29.3 27.03 L28.13 27.68 L27.6 28.1 L26.61 29.02 L25.9 30.17 L25.4 31.43 L25.25 32.78 L25.47 34.77 L25.72 35.41 Z"/><path d="M25.69 35.88 L24.52 36.66 L23.08 37.49 L21.57 38.23 L20 38.88 L18.43 38.23 L16.92 37.49 L15.48 36.66 L14.12 35.74 L12.84 34.74 L11.66 33.66 L10.56 32.49 L9.71 31.43 L9.06 30.51 L8.47 29.54 L7.55 27.71 L7.13 26.64 L6.77 25.53 L6.49 24.39 L6.31 23.45 L6.13 22 L6.05 20.5 L6.05 9.45 L20 4.32 L33.95 9.45 L33.95 20.25 L33.91 21.51"/></g><g data-part="mark"><path d="M36.5 27.6 V37.4 M31.6 33 L36.5 37.9 L41.4 33 M29.3 44.4 H43.7"/></g>`,
  glyph: `<g data-part="shield"><path class="b" d="M20 4.32 L33.95 9.45 V20.25 C33.95 29.25 28.1 35.82 20 38.88 C11.9 35.82 6.05 29.25 6.05 20.25 V9.45 Z"/></g><path class="gap i" d="M36.5 27.6 V37.4"/><path class="gap i" d="M31.6 33 L36.5 37.9 L41.4 33"/><path class="gap i" d="M29.3 44.4 H43.7"/><g data-part="mark"><path class="i" d="M36.5 27.6 V37.4"/><path class="i" d="M31.6 33 L36.5 37.9 L41.4 33"/><path class="i" d="M29.3 44.4 H43.7"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="shield"><path d="M20 4.32 L33.95 9.45 V20.25 C33.95 29.25 28.1 35.82 20 38.88 C11.9 35.82 6.05 29.25 6.05 20.25 V9.45 Z" fill="#6C8CFF" stroke="#6C8CFF"/></g><path d="M36.5 27.6 V37.4" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M31.6 33 L36.5 37.9 L41.4 33" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M29.3 44.4 H43.7" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 27.6 V37.4" fill="none" stroke="#6C8CFF"/><path d="M31.6 33 L36.5 37.9 L41.4 33" fill="none" stroke="#6C8CFF"/><path d="M29.3 44.4 H43.7" fill="none" stroke="#6C8CFF"/></g></g></svg>`,
  parts: {shield: null, mark: null},
  motion: [{verb: "press", part: "shield", depth: 2, sfx: "clink"}, {verb: "slide", part: "mark", by: [0, 4.5], hold: 80, sfx: "drop", delay: 150}],
};
