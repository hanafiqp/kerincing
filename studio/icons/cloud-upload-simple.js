// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "cloud-upload-simple",
  label: "Cloud upload simple",
  group: "Files & documents",
  story: "Arrow shoots up into the cloud",
  color: "#3FA9F5",
  simple: "cloud-upload",
  line: `<path class="s" d="M12.27 32.86 L11.31 32.58 L10.39 32.2 L9.51 31.72 L8.69 31.15 L7.94 30.5 L7.26 29.77 L6.67 28.96 L6.06 27.88 L5.68 26.96 L5.4 26 L5.22 25.02 L5.15 24.02 L5.19 23.03 L5.34 22.04 L5.6 21.08 L5.95 20.15 L6.41 19.26 L7.11 18.23 L7.76 17.48 L8.69 16.65 L9.72 15.95 L10.84 15.4 L11.78 15.07 L13 14.8 L13.27 13.84 L13.61 12.91 L14.03 12.01 L14.53 11.15 L15.1 10.34 L15.73 9.57 L16.43 8.86 L17.18 8.22 L17.99 7.63 L18.84 7.12 L19.73 6.68 L20.66 6.32 L21.61 6.04 L22.58 5.84 L23.57 5.72 L24.56 5.68 L25.55 5.73 L26.54 5.86 L27.51 6.07 L28.45 6.37 L29.38 6.74 L30.04 7.07 L30.9 7.57 L31.71 8.15 L32.47 8.79 L33 9.31 L33.96 10.44 L34.39 11.06 L34.9 11.91 L35.23 12.58 L35.6 13.5 L36.55 13.8 L37.7 14.3 L38.77 14.94 L39.56 15.55 L40.46 16.41 L41.1 17.18 L41.78 18.22 L42.33 19.34 L42.67 20.28 L42.91 21.25 L43.06 22.24 L43.09 23.49 L42.98 24.73 L42.77 25.71 L42.47 26.66 L42.08 27.58 L41.6 28.45 L40.87 29.47 L40.21 30.22 L39.47 30.89 L38.46 31.62 L37.59 32.12 L36.68 32.52 L35.73 32.83"/><g data-part="arrow"><path d="M24 42 V22 M17 28.5 L24 21.5 L31 28.5"/></g>`,
  glyph: `<path class="b" d="M13 33 A9.2 9.2 0 0 1 13 14.8 A11.8 11.8 0 0 1 35.6 13.5 A10 10 0 0 1 35 33 Z"/><g data-part="arrow"><path class="i" d="M24 42 L24 32.5"/><path class="ko i" d="M24 32.5 L24 22"/><path class="ko i" d="M17 28.5 L24 21.5 L31 28.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M13 33 A9.2 9.2 0 0 1 13 14.8 A11.8 11.8 0 0 1 35.6 13.5 A10 10 0 0 1 35 33 Z" fill="#3FA9F5" stroke="#3FA9F5"/><g data-part="arrow"><path d="M24 42 L24 32.5" fill="none" stroke="#3FA9F5"/><path d="M24 32.5 L24 22" fill="none" stroke="#fff"/><path d="M17 28.5 L24 21.5 L31 28.5" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {arrow: null},
  motion: [{verb: "slide", part: "arrow", by: [0, -5], hold: 300, material: "whoosh", sfx: "swoosh"}],
};
