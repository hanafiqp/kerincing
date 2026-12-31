// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "shield-file-simple",
  label: "Shield file simple",
  group: "Locks & keys",
  story: "Shield takes a hit, page lifts",
  color: "#6C8CFF",
  body: "metal",
  size: 1.5,
  simple: "shield-file",
  line: `<g data-part="shield"><path class="s n" d="M23.91 37.02 L22.23 37.92 L20 38.88 L18.65 38.33 L16.92 37.49 L15.68 36.78 L14.12 35.74 L13.02 34.89 L11.66 33.66 L10.71 32.66 L9.06 30.51 L7.93 28.54 L7.21 26.85 L6.65 25.08 L6.27 23.21 L6.06 20.76 L6.05 9.45 L20 4.32 L33.95 9.45 L33.89 21.75 L33.09 22.04 L30.32 22.05 L29.37 22.17 L28.46 22.43 L26.8 23.3 L26.06 23.89 L25.5 24.66 L24.99 25.45 L24.61 26.33 L24.37 27.27 L24.23 30.14 L24.28 32.65 L24.2 36.3 Z"/><path d="M24.12 36.9 L22.23 37.92 L20 38.88 L18.87 38.42 L17.34 37.71 L15.88 36.9 L14.5 36.01 L13.2 35.03 L11.98 33.97 L10.87 32.83 L9.85 31.61 L9.06 30.51 L8.04 28.74 L7.21 26.85 L6.59 24.85 L6.23 22.97 L6.11 21.75 L6.05 20.5 L6.05 9.45 L20 4.32 L33.95 9.45 L33.95 20.25 L33.87 22"/></g><g data-part="mark"><path class="s ac" d="M30.6 28.4 H38 L42.8 33.2 V44.6 H30.6 Z"/></g>`,
  glyph: `<g data-part="shield"><path class="b" d="M20 4.32 L33.95 9.45 V20.25 C33.95 29.25 28.1 35.82 20 38.88 C11.9 35.82 6.05 29.25 6.05 20.25 V9.45 Z"/></g><path class="gap b" d="M30.6 28.4 H38 L42.8 33.2 V44.6 H30.6 Z"/><g data-part="mark"><path class="i" d="M30.6 28.4 H38 L42.8 33.2 V44.6 H30.6 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="shield"><path d="M20 4.32 L33.95 9.45 V20.25 C33.95 29.25 28.1 35.82 20 38.88 C11.9 35.82 6.05 29.25 6.05 20.25 V9.45 Z" fill="#6C8CFF" stroke="#6C8CFF"/></g><path d="M30.6 28.4 H38 L42.8 33.2 V44.6 H30.6 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M30.6 28.4 H38 L42.8 33.2 V44.6 H30.6 Z" fill="none" stroke="#6C8CFF"/></g></g></svg>`,
  parts: {shield: null, mark: null},
  motion: [{verb: "press", part: "shield", depth: 2, sfx: "clink"}, {part: "mark", verb: "slide", by: [0, -3], hold: 70, sfx: "rustle", delay: 150}],
};
