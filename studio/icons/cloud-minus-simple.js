// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "cloud-minus-simple",
  label: "Cloud minus simple",
  group: "Cloud & servers",
  story: "Cloud drifts, minus slides",
  color: "#4DA6F2",
  body: "cloth",
  size: 1.6,
  simple: "cloud-minus",
  line: `<g data-part="cloud"><path class="s n" d="M23 35 L12.01 34.97 L10.55 34.69 L9.62 34.38 L8.72 33.96 L7.48 33.14 L6.4 32.13 L5.51 30.95 L4.83 29.64 L4.5 28.71 L4.28 27.74 L4.18 26.76 L4.18 25.77 L4.4 24.31 L4.86 22.9 L5.55 21.59 L6.14 20.79 L6.8 20.07 L7.55 19.42 L8.37 18.86 L9.69 18.21 L10.63 17.9 L11.6 17.7 L11.99 16.26 L12.35 15.34 L13.05 14.03 L13.92 12.82 L14.59 12.09 L15.71 11.11 L16.52 10.54 L17.83 9.84 L19.23 9.31 L20.68 8.98 L21.66 8.87 L23.15 8.88 L24.62 9.08 L26.06 9.48 L27.42 10.07 L28.7 10.84 L30.21 12.12 L31.18 13.24 L32.23 14.93 L32.8 16.3 L33.77 16.47 L34.72 16.74 L35.64 17.1 L36.51 17.56 L37.33 18.11 L38.08 18.74 L38.77 19.45 L39.38 20.22 L39.9 21.06 L40.34 21.94 L40.68 22.87 L40.92 23.82 L41.06 24.8 L41.09 25.79 L41.02 26.77 L40.85 27.74 L40.58 28.69 L40 30.04 L38.73 30.18 L37.68 30.11 L33.5 30.18 L29.46 30.12 L28.43 30.26 L27.38 30.52 L26.42 30.97 L25.56 31.57 L24.74 32.27 L23.63 34.04 Z"/><path d="M23.25 35 L12.5 35 L11.26 34.86 L10.53 34.69 L9.82 34.46 L8.69 33.94 L7.84 33.41 L6.88 32.62 L6.04 31.7 L5.46 30.88 L4.89 29.78 L4.47 28.6 L4.27 27.63 L4.17 26.63 L4.17 25.89 L4.24 25.14 L4.43 24.16 L4.65 23.45 L5.03 22.52 L5.51 21.65 L6.1 20.84 L6.59 20.28 L7.13 19.76 L7.72 19.3 L8.55 18.75 L9.44 18.31 L10.14 18.04 L10.87 17.84 L11.6 17.7 L11.99 16.26 L12.57 14.89 L13.33 13.61 L14.25 12.45 L15.32 11.42 L16.52 10.54 L17.83 9.84 L19.23 9.31 L20.19 9.07 L21.42 8.89 L22.41 8.85 L23.4 8.9 L24.38 9.03 L25.35 9.25 L26.52 9.65 L27.42 10.07 L28.28 10.56 L29.1 11.13 L29.85 11.77 L30.72 12.66 L31.33 13.44 L31.87 14.27 L32.33 15.15 L32.8 16.3 L34.26 16.59 L35.66 17.11 L36.96 17.85 L37.75 18.45 L38.3 18.95 L39.28 20.08 L40.06 21.35 L40.63 22.72 L40.98 24.17 L41.09 25.66 L40.97 27.15 L40.62 28.6 L40.03 29.97"/></g><g data-part="mark"><path d="M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="cloud"><path class="b" d="M12.5 35 A8.7 8.7 0 0 1 11.6 17.7 A11 11 0 0 1 32.8 16.3 A9.4 9.4 0 0 1 32.5 35 Z"/></g><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="cloud"><path d="M12.5 35 A8.7 8.7 0 0 1 11.6 17.7 A11 11 0 0 1 32.8 16.3 A9.4 9.4 0 0 1 32.5 35 Z" fill="#4DA6F2" stroke="#4DA6F2"/></g><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 36.5 H43.5" fill="none" stroke="#4DA6F2"/></g></g></svg>`,
  parts: {cloud: null, mark: null},
  motion: [{verb: "slide", part: "cloud", by: [2.4, 0], hold: 40, material: "whoosh"}, {verb: "slide", part: "mark", by: [-5, 0], hold: 90, sfx: "remove", delay: 150}],
};
