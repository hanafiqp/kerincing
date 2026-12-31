// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "cloud-file-simple",
  label: "Cloud file simple",
  group: "Cloud actions",
  story: "Cloud drifts, page lifts",
  color: "#4DA6F2",
  body: "cloth",
  size: 1.6,
  simple: "cloud-file",
  line: `<g data-part="cloud"><path class="s n" d="M24 35 L12.5 35 L11.52 34.9 L10.55 34.69 L9.62 34.38 L8.72 33.96 L7.88 33.44 L6.74 32.49 L5.78 31.36 L5.03 30.09 L4.5 28.71 L4.22 27.25 L4.18 25.77 L4.4 24.31 L4.86 22.9 L5.3 22.01 L6.14 20.79 L6.8 20.07 L7.55 19.42 L8.8 18.62 L10.16 18.04 L11.6 17.7 L11.99 16.26 L12.35 15.34 L13.33 13.61 L13.92 12.82 L14.95 11.74 L16.52 10.54 L17.39 10.05 L18.75 9.47 L20.19 9.07 L21.66 8.87 L23.15 8.88 L24.62 9.08 L26.06 9.48 L27.42 10.07 L28.28 10.56 L29.48 11.44 L30.88 12.85 L31.99 14.49 L32.8 16.3 L34.25 16.59 L35.64 17.1 L36.92 17.82 L38.08 18.74 L38.77 19.45 L39.65 20.63 L40.13 21.49 L40.52 22.4 L37.55 22.02 L32.45 22.01 L30.22 22.09 L29.06 22.22 L27.99 22.6 L27 23.15 L26.1 23.85 L25.4 24.75 L24.84 25.76 L24.45 26.85 L24.23 27.99 L24.28 32.33 L24.22 34.15 Z"/><path d="M24 35 L12.5 35 L11.26 34.86 L10.29 34.62 L9.36 34.27 L8.47 33.82 L7.64 33.26 L6.88 32.62 L6.04 31.7 L5.46 30.88 L4.99 30.01 L4.62 29.08 L4.41 28.36 L4.23 27.38 L4.16 26.39 L4.21 25.39 L4.37 24.41 L4.65 23.45 L5.03 22.52 L5.51 21.65 L5.94 21.04 L6.59 20.28 L7.32 19.6 L8.13 19.01 L8.77 18.63 L9.68 18.21 L10.62 17.9 L11.6 17.7 L11.84 16.74 L12.16 15.8 L12.57 14.89 L13.05 14.03 L13.62 13.21 L14.25 12.45 L14.95 11.74 L15.71 11.11 L16.95 10.29 L18.29 9.64 L19.71 9.18 L21.17 8.92 L22.66 8.85 L24.14 8.99 L25.59 9.32 L26.98 9.85 L28.07 10.43 L28.9 10.98 L29.67 11.6 L30.55 12.48 L31.18 13.24 L31.87 14.27 L32.33 15.15 L32.8 16.3 L34.26 16.59 L35.66 17.11 L36.96 17.85 L38.12 18.78 L38.97 19.69 L39.56 20.49 L40.17 21.57 L40.55 22.49"/></g><g data-part="mark"><path class="s ac" d="M30.6 28.4 H38 L42.8 33.2 V44.6 H30.6 Z"/></g>`,
  glyph: `<g data-part="cloud"><path class="b" d="M12.5 35 A8.7 8.7 0 0 1 11.6 17.7 A11 11 0 0 1 32.8 16.3 A9.4 9.4 0 0 1 32.5 35 Z"/></g><path class="gap b" d="M30.6 28.4 H38 L42.8 33.2 V44.6 H30.6 Z"/><g data-part="mark"><path class="i" d="M30.6 28.4 H38 L42.8 33.2 V44.6 H30.6 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="cloud"><path d="M12.5 35 A8.7 8.7 0 0 1 11.6 17.7 A11 11 0 0 1 32.8 16.3 A9.4 9.4 0 0 1 32.5 35 Z" fill="#4DA6F2" stroke="#4DA6F2"/></g><path d="M30.6 28.4 H38 L42.8 33.2 V44.6 H30.6 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M30.6 28.4 H38 L42.8 33.2 V44.6 H30.6 Z" fill="none" stroke="#4DA6F2"/></g></g></svg>`,
  parts: {cloud: null, mark: null},
  motion: [{verb: "slide", part: "cloud", by: [2.4, 0], hold: 40, material: "whoosh"}, {part: "mark", verb: "slide", by: [0, -3], hold: 70, sfx: "rustle", delay: 150}],
};
