// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "map-pin-check-simple",
  label: "Map pin check simple",
  group: "Basic places & time",
  story: "Pin hops, check lands",
  color: "#F04A50",
  accent: "#2FC274",
  body: "plastic",
  size: 0.5,
  simple: "map-pin-check",
  line: `<g data-part="base"><g data-part="pin"><path class="s n" d="M23.02 37.27 L20 40.48 L15.77 35.96 L13.19 33.06 L10.97 30.31 L9.36 28.04 L8.26 26.2 L7.38 24.37 L6.73 22.55 L6.33 20.72 L6.2 18.86 L6.33 16.98 L6.69 15.19 L7.28 13.48 L8.08 11.89 L9.07 10.42 L10.55 8.79 L11.91 7.67 L13.41 6.72 L15.04 5.97 L16.77 5.44 L18.59 5.13 L20.48 5.07 L22.33 5.26 L24.11 5.68 L25.79 6.32 L27.35 7.17 L28.79 8.21 L30.37 9.74 L31.45 11.14 L32.34 12.67 L32.89 13.9 L33.42 15.63 L33.67 16.98 L33.79 18.38 L33.75 19.98 L33.54 21.46 L33.16 22.92 L32.47 24.74 L31.54 26.57 L30.39 28.42 L29.03 30.31 L28.55 30.68 L27.36 31 L26.59 31.32 L25.27 32.24 L24.43 33.13 L23.69 34.53 L23.24 35.67 L23.2 36.86 Z"/><path class="s lt" d="M24.6 18.9 A4.6 4.6 0 0 1 20 23.5 A4.6 4.6 0 0 1 15.4 18.9 A4.6 4.6 0 0 1 20 14.3 A4.6 4.6 0 0 1 24.6 18.9 Z"/><path d="M23.05 37.24 L20 40.48 L14.96 35.07 L13.32 33.2 L11.82 31.4 L10.47 29.65 L9.42 28.13 L8.5 26.64 L7.82 25.34 L7.32 24.24 L6.97 23.32 L6.64 22.22 L6.43 21.3 L6.27 20.18 L6.21 19.24 L6.22 18.15 L6.3 17.21 L6.44 16.3 L6.69 15.19 L6.96 14.32 L7.37 13.28 L7.76 12.47 L8.31 11.51 L8.94 10.6 L9.63 9.74 L10.71 8.64 L11.74 7.8 L13.03 6.94 L14.21 6.32 L15.67 5.75 L16.99 5.39 L18.59 5.13 L20 5.06 L21.41 5.13 L22.79 5.34 L24.11 5.68 L25.58 6.23 L26.78 6.83 L28.09 7.67 L29.12 8.49 L30.22 9.57 L31.19 10.77 L31.92 11.89 L32.54 13.07 L33.04 14.32 L33.42 15.63 L33.67 16.98 L33.79 18.38 L33.77 19.8 L33.6 21.11 L33.31 22.4 L32.9 23.69 L32.36 24.98 L31.71 26.27 L30.82 27.75 L29.94 29.08 L28.8 30.61"/></g></g><g data-part="mark"><path class="liq" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  glyph: `<g data-part="base"><g data-part="pin"><path class="b" d="M20 40.48 C11.72 31.74 6.2 25.76 6.2 18.86 C6.2 11.22 12.36 5.06 20 5.06 C27.64 5.06 33.8 11.22 33.8 18.86 C33.8 25.76 28.28 31.74 20 40.48 Z"/><path class="ko n" d="M24.6 18.9 A4.6 4.6 0 0 1 20 23.5 A4.6 4.6 0 0 1 15.4 18.9 A4.6 4.6 0 0 1 20 14.3 A4.6 4.6 0 0 1 24.6 18.9 Z"/></g></g><path class="gap i" d="M29.5 37 L34.5 42 L43.5 31.5"/><g data-part="mark"><path class="i" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><g data-part="pin"><path d="M20 40.48 C11.72 31.74 6.2 25.76 6.2 18.86 C6.2 11.22 12.36 5.06 20 5.06 C27.64 5.06 33.8 11.22 33.8 18.86 C33.8 25.76 28.28 31.74 20 40.48 Z" fill="#F04A50" stroke="#F04A50"/><path d="M24.6 18.9 A4.6 4.6 0 0 1 20 23.5 A4.6 4.6 0 0 1 15.4 18.9 A4.6 4.6 0 0 1 20 14.3 A4.6 4.6 0 0 1 24.6 18.9 Z" fill="#fff"/></g></g><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#2FC274"/></g></g></svg>`,
  parts: {base: null, pin: "base", mark: null},
  motion: [{verb: "slide", part: "pin", by: [0, -2], hold: 50, sfx: "touch"}, {verb: "pop", part: "mark", scale: 1.2, sfx: "success", delay: 150}],
};
