// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "message-circle-text-simple",
  label: "Message circle text simple",
  group: "Round messages",
  story: "Bubble pops, lines write",
  color: "#16B8C4",
  body: "ui",
  size: 0.9,
  simple: "message-circle-text",
  line: `<g data-part="face1"><path class="s n" d="M22.31 38 L20.33 37.91 L18.37 37.58 L16 36.84 L14.2 36 L5.8 38.5 L8 30.4 L7.25 29.1 L6.62 27.75 L6.12 26.34 L5.75 24.89 L5.42 22.42 L5.4 20.92 L5.52 19.43 L6.02 16.99 L6.88 14.65 L7.82 12.89 L9.28 10.87 L10.65 9.42 L12.19 8.15 L13.87 7.08 L15.67 6.22 L17.56 5.58 L19.51 5.17 L21.5 5 L23.98 5.11 L25.94 5.46 L27.84 6.04 L29.65 6.84 L31.36 7.86 L32.93 9.08 L34.35 10.47 L35.58 12.02 L36.62 13.72 L37.27 15.06 L37.78 16.46 L38.28 18.38 L38.49 19.86 L38.57 21.84 L38.47 23.33 L38.24 24.8 L37.88 26.24 L37.09 26.67 L28.68 26.61 L27.58 26.75 L26.46 26.99 L25.4 27.42 L24.52 28.06 L23.05 29.67 L22.58 30.65 L22.27 31.69 L22.14 32.78 L22.19 33.87 L22.41 34.95 L22.92 36 L23.2 36.97 Z"/><path d="M22.6 37.99 L21.6 37.99 L20.35 37.91 L19.37 37.78 L18.14 37.53 L17.18 37.26 L16.24 36.93 L15.32 36.55 L14.2 36 L5.8 38.5 L8 30.4 L7.25 29.1 L6.53 27.52 L6.05 26.1 L5.65 24.4 L5.45 22.92 L5.39 21.42 L5.49 19.68 L5.73 18.2 L6.09 16.75 L6.59 15.34 L7.21 13.98 L7.82 12.89 L8.66 11.65 L9.6 10.49 L10.65 9.42 L11.79 8.45 L12.81 7.73 L13.87 7.08 L15.21 6.41 L16.37 5.95 L17.56 5.58 L18.78 5.3 L20.01 5.11 L21.5 5 L23 5.03 L24.24 5.14 L25.47 5.35 L26.68 5.66 L28.09 6.14 L29.24 6.64 L30.34 7.22 L31.39 7.88 L32.4 8.63 L33.52 9.61 L34.38 10.51 L35.18 11.47 L35.9 12.49 L36.54 13.56 L37.1 14.68 L37.65 16.07 L38.08 17.5 L38.34 18.72 L38.5 19.96 L38.57 21.2 L38.55 22.45 L38.43 23.69 L38.22 24.92 L37.84 26.37"/></g><g data-part="mark"><path d="M28.5 33 H44.5 M28.5 40.5 H39"/></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M22 5 A16.5 16.5 0 1 1 14.2 36 L5.8 38.5 L8 30.4 A16.5 16.5 0 0 1 22 5 Z"/></g><path class="gap i" d="M28.5 33 H44.5"/><path class="gap i" d="M28.5 40.5 H39"/><g data-part="mark"><path class="i" d="M28.5 33 H44.5"/><path class="i" d="M28.5 40.5 H39"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M22 5 A16.5 16.5 0 1 1 14.2 36 L5.8 38.5 L8 30.4 A16.5 16.5 0 0 1 22 5 Z" fill="#16B8C4" stroke="#16B8C4"/></g><path d="M28.5 33 H44.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M28.5 40.5 H39" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M28.5 33 H44.5" fill="none" stroke="#16B8C4"/><path d="M28.5 40.5 H39" fill="none" stroke="#16B8C4"/></g></g></svg>`,
  parts: {face1: null, mark: null},
  motion: [{verb: "pop", part: "face1", scale: 1.1, origin: "10% 95%", sfx: "pop"}, {verb: "slide", part: "mark", by: [3, 0], hold: 60, sfx: "write", delay: 150}],
};
