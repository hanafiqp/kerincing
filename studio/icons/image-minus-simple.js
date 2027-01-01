// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "image-minus-simple",
  label: "Image minus simple",
  group: "Basic documents",
  story: "Sun hops, minus slides",
  color: "#3F9BFF",
  accent: "#FF8F4A",
  body: "paper",
  size: 0.9,
  simple: "image-minus",
  line: `<path class="s n" d="M22.74 35.48 L11.32 35.48 L10.36 35.4 L9.42 35.18 L8.1 34.57 L6.96 33.68 L6.07 32.54 L5.46 31.22 L5.18 29.8 L5.16 13.48 L5.24 12.52 L5.46 11.58 L6.07 10.26 L6.64 9.48 L7.32 8.8 L8.52 7.99 L9.42 7.62 L10.84 7.34 L30.68 7.32 L32.12 7.49 L33.48 7.99 L34.68 8.8 L35.36 9.48 L35.93 10.26 L36.54 11.58 L36.82 13 L36.82 29.8 L36.41 30.1 L35.62 30.16 L33.91 30.1 L33.48 30.19 L32.4 30.1 L29.72 30.14 L28.02 30.31 L27.23 30.58 L26.44 30.92 L25.09 31.9 L24.03 33.19 L23.65 33.93 L23.42 34.71 Z"/><g data-part="sun"><path class="s lt" d="M17.48 16.56 A2.64 2.64 0 0 1 14.84 19.2 A2.64 2.64 0 0 1 12.2 16.56 A2.64 2.64 0 0 1 14.84 13.92 A2.64 2.64 0 0 1 17.48 16.56 Z"/></g><path d="M22.99 35.48 L11.32 35.48 L10.09 35.36 L9.37 35.16 L8.68 34.89 L8.03 34.53 L7.42 34.09 L6.88 33.59 L6.4 33.02 L5.75 31.96 L5.34 30.79 L5.16 29.57 L5.16 13.48 L5.2 12.74 L5.34 12.01 L5.65 11.07 L5.99 10.4 L6.4 9.78 L7.05 9.04 L7.62 8.56 L8.46 8.03 L9.14 7.72 L10.33 7.4 L11.32 7.32 L30.93 7.32 L31.91 7.44 L32.86 7.72 L33.76 8.15 L34.58 8.71 L35.45 9.58 L36.13 10.62 L36.6 11.77 L36.8 12.74 L36.84 13.48 L36.84 29.32 L36.8 30.06"/><path d="M6.48 31.52 L14.84 23.6 l6.16 5.28 l7.48 -7.92 l8.36 7.92"/><g data-part="mark"><path class="liq" d="M29.5 36.5 H43.5"/></g>`,
  glyph: `<path class="b" d="M11.32 7.32 H30.68 A6.16 6.16 0 0 1 36.84 13.48 V29.32 A6.16 6.16 0 0 1 30.68 35.48 H11.32 A6.16 6.16 0 0 1 5.16 29.32 V13.48 A6.16 6.16 0 0 1 11.32 7.32 Z"/><g data-part="sun"><path class="ko i" d="M17.48 16.56 A2.64 2.64 0 0 1 14.84 19.2 A2.64 2.64 0 0 1 12.2 16.56 A2.64 2.64 0 0 1 14.84 13.92 A2.64 2.64 0 0 1 17.48 16.56 Z"/></g><path class="ko i" d="M6.48 31.52 L14.84 23.6 l6.16 5.28 l7.48 -7.92 l8.36 7.92"/><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11.32 7.32 H30.68 A6.16 6.16 0 0 1 36.84 13.48 V29.32 A6.16 6.16 0 0 1 30.68 35.48 H11.32 A6.16 6.16 0 0 1 5.16 29.32 V13.48 A6.16 6.16 0 0 1 11.32 7.32 Z" fill="#3F9BFF" stroke="#3F9BFF"/><g data-part="sun"><path d="M17.48 16.56 A2.64 2.64 0 0 1 14.84 19.2 A2.64 2.64 0 0 1 12.2 16.56 A2.64 2.64 0 0 1 14.84 13.92 A2.64 2.64 0 0 1 17.48 16.56 Z" fill="none" stroke="#fff"/></g><path d="M6.48 31.52 L14.84 23.6 l6.16 5.28 l7.48 -7.92 l8.36 7.92" fill="none" stroke="#fff"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 36.5 H43.5" fill="none" stroke="#FF8F4A"/></g></g></svg>`,
  parts: {sun: null, mark: null},
  motion: [{verb: "slide", part: "sun", by: [14, 0], hold: 100, sfx: "shutter"}, {verb: "slide", part: "mark", by: [-4, 0], hold: 90, sfx: "remove", delay: 150}],
};
