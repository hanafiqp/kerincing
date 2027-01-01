// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "search-file-simple",
  label: "Search file simple",
  group: "Find & link",
  story: "Lens looks round, page lifts",
  color: "#2F9BFF",
  body: "glass",
  size: 0.8,
  simple: "search-file",
  line: `<g data-part="base"><path class="liq" d="M24.09 30.16 L23.19 30.57 L22.02 30.98 L21.06 31.23 L20.09 31.4 L19.1 31.5 L17.87 31.51 L16.63 31.4 L15.66 31.23 L14.7 30.98 L13.53 30.57 L12.41 30.05 L11.56 29.55 L10.74 29 L9.79 28.21 L9.08 27.52 L8.43 26.77 L7.7 25.77 L7.19 24.92 L6.64 23.81 L6.29 22.89 L6 21.94 L5.79 20.98 L5.66 20 L5.6 18.76 L5.66 17.52 L5.79 16.54 L6 15.58 L6.29 14.63 L6.64 13.71 L7.19 12.6 L7.7 11.75 L8.43 10.75 L9.08 10 L9.79 9.31 L10.54 8.67 L11.56 7.97 L12.63 7.36 L13.53 6.95 L14.46 6.61 L15.66 6.29 L16.88 6.09 L17.87 6.01 L19.1 6.02 L20.09 6.12 L21.06 6.29 L22.02 6.54 L23.19 6.95 L24.09 7.36 L24.95 7.84 L25.78 8.38 L26.56 8.99 L27.47 9.83 L28.29 10.75 L28.88 11.54 L29.41 12.38 L29.98 13.48 L30.35 14.4 L30.72 15.58 L30.93 16.54 L31.06 17.52 L31.12 18.51 L31.08 19.75 L30.93 20.98 L30.72 21.94"/></g><g data-part="mark"><path class="liq" d="M30.6 28.4 H38 L42.8 33.2 V44.6 H30.6 Z"/></g>`,
  glyph: `<path class="gap b" d="M30.6 28.4 H38 L42.8 33.2 V44.6 H30.6 Z"/><g data-part="base"><path class="i o" d="M31.12 18.76 A12.76 12.76 0 0 1 18.36 31.52 A12.76 12.76 0 0 1 5.6 18.76 A12.76 12.76 0 0 1 18.36 6 A12.76 12.76 0 0 1 31.12 18.76 Z"/><path class="i o" d="M27.6 28 L36.84 37.24"/></g><g data-part="mark"><path class="i o" d="M30.6 28.4 H38 L42.8 33.2 V44.6 H30.6 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M30.6 28.4 H38 L42.8 33.2 V44.6 H30.6 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="base"><path d="M31.12 18.76 A12.76 12.76 0 0 1 18.36 31.52 A12.76 12.76 0 0 1 5.6 18.76 A12.76 12.76 0 0 1 18.36 6 A12.76 12.76 0 0 1 31.12 18.76 Z" fill="none" stroke="#2F9BFF" stroke-width="4.8"/><path d="M27.6 28 L36.84 37.24" fill="none" stroke="#2F9BFF" stroke-width="4.8"/></g><g data-part="mark"><path d="M30.6 28.4 H38 L42.8 33.2 V44.6 H30.6 Z" fill="none" stroke="#2F9BFF" stroke-width="4.8"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [-3, -2], hold: 50, material: "whoosh", part: "base"}, {part: "mark", verb: "slide", by: [0, -2.0999999999999996], hold: 70, sfx: "rustle", delay: 150}],
};
