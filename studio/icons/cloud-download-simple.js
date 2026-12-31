// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "cloud-download-simple",
  label: "Cloud download simple",
  group: "Files & documents",
  story: "Arrow drops out of the cloud, done",
  color: "#4C6EF5",
  simple: "cloud-download",
  line: `<path class="s" d="M11.07 32.5 L10.16 32.09 L9.3 31.59 L8.5 31 L7.76 30.32 L7.26 29.77 L6.67 28.96 L6.17 28.1 L5.76 27.19 L5.46 26.24 L5.25 25.27 L5.16 24.27 L5.16 23.53 L5.25 22.53 L5.46 21.56 L5.76 20.61 L6.17 19.7 L6.67 18.84 L7.26 18.03 L7.94 17.3 L8.89 16.5 L9.72 15.95 L10.84 15.4 L11.78 15.07 L13 14.8 L13.27 13.84 L13.61 12.91 L14.15 11.79 L14.67 10.94 L15.25 10.14 L15.9 9.39 L16.61 8.7 L17.38 8.06 L18.2 7.5 L19.06 7.01 L19.73 6.68 L20.66 6.32 L21.61 6.04 L22.58 5.84 L23.57 5.72 L24.56 5.68 L25.3 5.71 L26.29 5.82 L27.27 6.01 L28.22 6.28 L29.15 6.64 L30.04 7.07 L30.69 7.44 L31.51 8 L32.1 8.46 L32.83 9.13 L33.34 9.67 L33.96 10.44 L34.39 11.06 L34.9 11.91 L35.23 12.58 L35.6 13.5 L36.55 13.8 L37.7 14.3 L38.77 14.94 L39.56 15.55 L40.46 16.41 L41.1 17.18 L41.66 18.01 L42.13 18.89 L42.51 19.81 L42.8 20.77 L43 21.75 L43.09 22.74 L43.08 23.74 L42.98 24.73 L42.77 25.71 L42.47 26.66 L42.08 27.58 L41.6 28.45 L41.03 29.28 L40.38 30.04 L39.66 30.73 L38.88 31.35 L38.03 31.88 L36.91 32.43"/><g data-part="arrow"><path d="M24 21.5 V41.5 M17 35 L24 42 L31 35"/></g>`,
  glyph: `<path class="b" d="M13 33 A9.2 9.2 0 0 1 13 14.8 A11.8 11.8 0 0 1 35.6 13.5 A10 10 0 0 1 35 33 Z"/><g data-part="arrow"><path class="i" d="M24 33 L24 41.5"/><path class="i" d="M17 35 L24 42 L31 35"/><path class="ko i" d="M24 21.5 L24 33"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M13 33 A9.2 9.2 0 0 1 13 14.8 A11.8 11.8 0 0 1 35.6 13.5 A10 10 0 0 1 35 33 Z" fill="#4C6EF5" stroke="#4C6EF5"/><g data-part="arrow"><path d="M24 33 L24 41.5" fill="none" stroke="#4C6EF5"/><path d="M17 35 L24 42 L31 35" fill="none" stroke="#4C6EF5"/><path d="M24 21.5 L24 33" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {arrow: null},
  motion: [{verb: "slide", part: "arrow", by: [0, 3], hold: 300, material: "whoosh", sfx: "success"}],
};
