// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "map-pin-minus-simple",
  label: "Map pin minus simple",
  group: "Basic places & time",
  story: "Pin hops, minus slides",
  color: "#F04A50",
  accent: "#5B7CFF",
  body: "plastic",
  size: 0.5,
  simple: "map-pin-minus",
  line: `<g data-part="pin"><path class="s n" d="M23.02 37.27 L20 40.48 L15.77 35.96 L13.19 33.06 L10.97 30.31 L9.36 28.04 L8.26 26.2 L7.38 24.37 L6.73 22.55 L6.33 20.72 L6.2 18.86 L6.33 16.98 L6.69 15.19 L7.28 13.48 L8.08 11.89 L9.07 10.42 L10.55 8.79 L11.91 7.67 L13.41 6.72 L15.04 5.97 L16.77 5.44 L18.59 5.13 L20.48 5.07 L22.33 5.26 L24.11 5.68 L25.79 6.32 L27.35 7.17 L28.79 8.21 L30.37 9.74 L31.45 11.14 L32.34 12.67 L32.89 13.9 L33.42 15.63 L33.67 16.98 L33.79 18.38 L33.75 19.98 L33.54 21.46 L33.16 22.92 L32.62 24.37 L31.74 26.2 L30.64 28.04 L29.32 29.93 L29.06 30.12 L28.19 30.24 L26.95 30.65 L25.81 31.28 L24.56 32.46 L23.84 33.53 L23.27 35.14 L23.2 36.83 Z"/><path class="s lt" d="M24.6 18.9 A4.6 4.6 0 0 1 20 23.5 A4.6 4.6 0 0 1 15.4 18.9 A4.6 4.6 0 0 1 20 14.3 A4.6 4.6 0 0 1 24.6 18.9 Z"/><path d="M23.05 37.24 L20 40.48 L15.15 35.28 L13.49 33.4 L11.97 31.59 L10.61 29.84 L9.54 28.32 L8.61 26.82 L7.91 25.53 L7.4 24.42 L7.04 23.51 L6.69 22.4 L6.47 21.48 L6.29 20.37 L6.21 19.43 L6.21 18.38 L6.27 17.45 L6.4 16.53 L6.63 15.41 L6.89 14.53 L7.28 13.48 L7.66 12.67 L8.19 11.7 L8.81 10.77 L9.49 9.91 L10.55 8.79 L11.56 7.93 L12.84 7.05 L14.01 6.42 L15.46 5.82 L16.77 5.44 L18.12 5.19 L19.52 5.07 L20.95 5.09 L22.33 5.26 L23.68 5.55 L25.17 6.06 L26.39 6.62 L27.72 7.41 L28.79 8.21 L29.92 9.25 L30.93 10.42 L31.69 11.51 L32.34 12.67 L32.89 13.9 L33.31 15.19 L33.6 16.53 L33.77 17.91 L33.79 19.24 L33.69 20.55 L33.45 21.85 L33.09 23.14 L32.6 24.42 L32 25.71 L31.17 27.19 L30.33 28.51 L29.24 30.03"/></g><g data-part="mark"><path class="liq" d="M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="pin"><path class="b" d="M20 40.48 C11.72 31.74 6.2 25.76 6.2 18.86 C6.2 11.22 12.36 5.06 20 5.06 C27.64 5.06 33.8 11.22 33.8 18.86 C33.8 25.76 28.28 31.74 20 40.48 Z"/><path class="ko n" d="M24.6 18.9 A4.6 4.6 0 0 1 20 23.5 A4.6 4.6 0 0 1 15.4 18.9 A4.6 4.6 0 0 1 20 14.3 A4.6 4.6 0 0 1 24.6 18.9 Z"/></g><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="pin"><path d="M20 40.48 C11.72 31.74 6.2 25.76 6.2 18.86 C6.2 11.22 12.36 5.06 20 5.06 C27.64 5.06 33.8 11.22 33.8 18.86 C33.8 25.76 28.28 31.74 20 40.48 Z" fill="#F04A50" stroke="#F04A50"/><path d="M24.6 18.9 A4.6 4.6 0 0 1 20 23.5 A4.6 4.6 0 0 1 15.4 18.9 A4.6 4.6 0 0 1 20 14.3 A4.6 4.6 0 0 1 24.6 18.9 Z" fill="#fff"/></g><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 36.5 H43.5" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {pin: null, mark: null},
  motion: [{verb: "slide", part: "pin", by: [0, -2], hold: 50, sfx: "touch"}, {verb: "slide", part: "mark", by: [-4, 0], hold: 90, sfx: "remove", delay: 150}],
};
