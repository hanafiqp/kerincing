// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "copy-minus-simple",
  label: "Copy minus simple",
  group: "Basic documents",
  story: "Pages shuffle, minus slides",
  color: "#3D7BFF",
  accent: "#FF8F4A",
  body: "paper",
  size: 0.8,
  simple: "copy-minus",
  line: `<g data-part="copy"><path class="s n" d="M22.69 37.24 L18.75 37.22 L17.33 36.88 L16.46 36.45 L15.34 35.52 L14.75 34.74 L14.32 33.87 L14.05 32.93 L13.96 31.96 L13.96 19.64 L14.05 18.67 L14.51 17.29 L15.34 16.08 L16.46 15.15 L17.8 14.56 L19.24 14.36 L31.56 14.36 L32.53 14.45 L33.91 14.91 L34.74 15.43 L35.77 16.46 L36.29 17.29 L36.75 18.67 L36.84 19.64 L36.84 29.99 L35.55 30.17 L34.17 30.11 L33.7 30.19 L32.57 30.11 L28.75 30.18 L26.95 30.65 L26.14 31.07 L25.43 31.61 L24.75 32.23 L24.2 32.94 L23.44 34.56 L23.24 35.43 L23.2 36.32 Z"/><path d="M22.94 37.24 L18.75 37.22 L18.03 37.1 L17.11 36.79 L16.26 36.32 L15.68 35.86 L15.34 35.52 L15.03 35.14 L14.63 34.53 L14.41 34.09 L14.16 33.4 L14.01 32.69 L13.96 31.96 L13.96 19.64 L14.01 18.91 L14.1 18.43 L14.32 17.73 L14.63 17.07 L14.88 16.66 L15.34 16.08 L15.87 15.58 L16.46 15.15 L16.89 14.91 L17.8 14.56 L18.27 14.45 L19 14.37 L31.8 14.37 L32.77 14.5 L33.47 14.72 L34.13 15.03 L34.74 15.43 L35.46 16.08 L35.77 16.46 L36.17 17.07 L36.57 17.96 L36.79 18.91 L36.84 19.64 L36.84 29.99"/></g><path d="M28.04 14.36 v-3.52 a5.28 5.28 0 0 0 -5.28 -5.28 H10.44 a5.28 5.28 0 0 0 -5.28 5.28 v12.32 a5.28 5.28 0 0 0 5.28 5.28 h3.52"/><g data-part="mark"><path class="liq" d="M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="copy"><path class="b" d="M19.24 14.36 H31.56 A5.28 5.28 0 0 1 36.84 19.64 V31.96 A5.28 5.28 0 0 1 31.56 37.24 H19.24 A5.28 5.28 0 0 1 13.96 31.96 V19.64 A5.28 5.28 0 0 1 19.24 14.36 Z"/></g><path class="gap i" d="M29.5 36.5 H43.5"/><path class="i" d="M28.04 14.36 v-3.52 a5.28 5.28 0 0 0 -5.28 -5.28 H10.44 a5.28 5.28 0 0 0 -5.28 5.28 v12.32 a5.28 5.28 0 0 0 5.28 5.28 h3.52"/><g data-part="mark"><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="copy"><path d="M19.24 14.36 H31.56 A5.28 5.28 0 0 1 36.84 19.64 V31.96 A5.28 5.28 0 0 1 31.56 37.24 H19.24 A5.28 5.28 0 0 1 13.96 31.96 V19.64 A5.28 5.28 0 0 1 19.24 14.36 Z" fill="#3D7BFF" stroke="#3D7BFF"/></g><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M28.04 14.36 v-3.52 a5.28 5.28 0 0 0 -5.28 -5.28 H10.44 a5.28 5.28 0 0 0 -5.28 5.28 v12.32 a5.28 5.28 0 0 0 5.28 5.28 h3.52" fill="none" stroke="#3D7BFF"/><g data-part="mark"><path d="M29.5 36.5 H43.5" fill="none" stroke="#FF8F4A"/></g></g></svg>`,
  parts: {copy: null, mark: null},
  motion: [{verb: "slide", by: [-3, -3], hold: 50, sfx: "touch", part: "copy"}, {verb: "slide", part: "mark", by: [-4, 0], hold: 90, sfx: "remove", delay: 150}],
};
