// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "image-edit-simple",
  label: "Image edit simple",
  group: "Basic documents",
  story: "Sun hops, pencil scribbles",
  color: "#3F9BFF",
  accent: "#FF8F4A",
  body: "paper",
  size: 0.9,
  simple: "image-edit",
  line: `<path class="s n" d="M23.73 35.48 L11.32 35.48 L10.36 35.4 L9.42 35.18 L8.1 34.57 L6.96 33.68 L6.07 32.54 L5.46 31.22 L5.18 29.8 L5.18 13 L5.46 11.58 L5.83 10.68 L6.34 9.86 L7.32 8.8 L8.1 8.23 L8.96 7.79 L9.88 7.49 L10.84 7.34 L31.16 7.34 L32.58 7.62 L33.9 8.23 L35.04 9.12 L35.93 10.26 L36.54 11.58 L36.82 13 L36.84 22.88 L35.26 24.04 L33.41 25.97 L31.88 27.38 L30.19 29.17 L24.51 34.81 Z"/><g data-part="sun"><path class="s lt" d="M17.48 16.56 A2.64 2.64 0 0 1 14.84 19.2 A2.64 2.64 0 0 1 12.2 16.56 A2.64 2.64 0 0 1 14.84 13.92 A2.64 2.64 0 0 1 17.48 16.56 Z"/></g><g data-part="mark"><path class="s ac" d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z"/></g><path d="M23.73 35.48 L11.32 35.48 L10.33 35.4 L9.14 35.08 L8.03 34.53 L7.42 34.09 L6.88 33.59 L6.11 32.61 L5.75 31.96 L5.4 31.03 L5.24 30.31 L5.16 29.57 L5.16 13.23 L5.28 12.25 L5.65 11.07 L6.25 9.98 L7.05 9.04 L7.82 8.41 L8.91 7.81 L10.09 7.44 L11.07 7.32 L30.93 7.32 L32.15 7.5 L33.32 7.91 L34.38 8.56 L34.95 9.04 L35.45 9.58 L36.13 10.62 L36.44 11.3 L36.66 12.01 L36.8 12.74 L36.84 13.48 L36.84 22.88"/><path d="M6.48 31.52 L14.84 23.6 L21 28.88 L28.48 20.96 L33.46 25.68"/>`,
  glyph: `<path class="b" d="M11.32 7.32 H30.68 A6.16 6.16 0 0 1 36.84 13.48 V29.32 A6.16 6.16 0 0 1 30.68 35.48 H11.32 A6.16 6.16 0 0 1 5.16 29.32 V13.48 A6.16 6.16 0 0 1 11.32 7.32 Z"/><g data-part="sun"><path class="ko i" d="M17.48 16.56 A2.64 2.64 0 0 1 14.84 19.2 A2.64 2.64 0 0 1 12.2 16.56 A2.64 2.64 0 0 1 14.84 13.92 A2.64 2.64 0 0 1 17.48 16.56 Z"/></g><path class="ko i" d="M6.48 31.52 L14.84 23.6 l6.16 5.28 l7.48 -7.92 l8.36 7.92"/><path class="gap b" d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z"/><g data-part="mark"><path class="i" d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11.32 7.32 H30.68 A6.16 6.16 0 0 1 36.84 13.48 V29.32 A6.16 6.16 0 0 1 30.68 35.48 H11.32 A6.16 6.16 0 0 1 5.16 29.32 V13.48 A6.16 6.16 0 0 1 11.32 7.32 Z" fill="#3F9BFF" stroke="#3F9BFF"/><g data-part="sun"><path d="M17.48 16.56 A2.64 2.64 0 0 1 14.84 19.2 A2.64 2.64 0 0 1 12.2 16.56 A2.64 2.64 0 0 1 14.84 13.92 A2.64 2.64 0 0 1 17.48 16.56 Z" fill="none" stroke="#fff"/></g><path d="M6.48 31.52 L14.84 23.6 l6.16 5.28 l7.48 -7.92 l8.36 7.92" fill="none" stroke="#fff"/><path d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z" fill="none" stroke="#FF8F4A"/></g></g></svg>`,
  parts: {sun: null, mark: null},
  motion: [{verb: "slide", part: "sun", by: [14, 0], hold: 100, sfx: "shutter"}, {verb: "ring", part: "mark", pivot: [42.7, 30.3], style: "rattle", amp: 10, cycles: 4, tone: "none", sfx: "write", delay: 150}],
};
