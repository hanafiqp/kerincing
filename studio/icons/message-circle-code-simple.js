// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "message-circle-code-simple",
  label: "Message circle code simple",
  group: "Round messages",
  story: "Bubble pops, brackets type",
  color: "#16B8C4",
  body: "ui",
  size: 0.9,
  simple: "message-circle-code",
  line: `<g data-part="face1"><path class="s n" d="M21.82 38 L19.83 37.85 L17.89 37.46 L16 36.84 L14.2 36 L5.8 38.5 L8 30.4 L7.25 29.1 L6.44 27.28 L5.86 25.38 L5.5 23.41 L5.39 21.42 L5.47 19.93 L5.68 18.44 L6.17 16.51 L6.88 14.65 L8.09 12.47 L9.6 10.49 L11.02 9.09 L12.6 7.87 L14.76 6.62 L16.61 5.87 L19.02 5.25 L21 5.02 L23.49 5.06 L25.94 5.46 L27.84 6.04 L29.65 6.84 L31.77 8.15 L33.3 9.41 L34.99 11.23 L35.86 12.44 L36.85 14.16 L37.63 15.99 L38.18 17.9 L38.43 19.36 L38.57 21.34 L38.47 23.33 L38.24 24.8 L37.33 25.15 L33.06 25.14 L31.26 25.37 L30.41 25.68 L28.88 26.65 L24.52 31.37 L23.22 32.96 L22.7 33.87 L22.35 34.86 L22.16 35.88 L22.16 36.92 Z"/><path d="M22.1 38 L21.1 37.97 L20.11 37.88 L19.12 37.73 L18.14 37.53 L17.18 37.26 L16.24 36.93 L15.32 36.55 L14.2 36 L5.8 38.5 L8 30.4 L7.25 29.1 L6.62 27.75 L6.05 26.1 L5.7 24.64 L5.48 23.16 L5.39 21.67 L5.47 19.93 L5.68 18.44 L6.02 16.99 L6.5 15.57 L6.99 14.42 L7.69 13.1 L8.51 11.85 L9.44 10.68 L10.47 9.59 L11.4 8.76 L12.39 8.01 L13.44 7.33 L14.54 6.73 L15.67 6.22 L17.08 5.72 L18.29 5.4 L19.51 5.17 L20.75 5.04 L22.25 5 L23.49 5.06 L24.73 5.22 L25.95 5.46 L27.15 5.8 L28.33 6.23 L29.46 6.75 L30.55 7.35 L31.6 8.03 L32.78 8.94 L33.7 9.79 L34.55 10.7 L35.33 11.67 L36.03 12.7 L36.66 13.78 L37.2 14.91 L37.73 16.3 L38.08 17.5 L38.34 18.72 L38.5 19.96 L38.57 21.2 L38.55 22.45 L38.43 23.69 L38.22 24.92"/></g><g data-part="mark"><path d="M33 31.5 L28.5 36.5 L33 41.5 M39.5 31.5 L44 36.5 L39.5 41.5"/></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M22 5 A16.5 16.5 0 1 1 14.2 36 L5.8 38.5 L8 30.4 A16.5 16.5 0 0 1 22 5 Z"/></g><path class="gap b" d="M28.5 36.5 L33 31.5 H39.5 L44 36.5 L39.5 41.5 H33 Z"/><path class="gap i" d="M33 31.5 L28.5 36.5 L33 41.5"/><path class="gap i" d="M39.5 31.5 L44 36.5 L39.5 41.5"/><g data-part="mark"><path class="i" d="M33 31.5 L28.5 36.5 L33 41.5"/><path class="i" d="M39.5 31.5 L44 36.5 L39.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M22 5 A16.5 16.5 0 1 1 14.2 36 L5.8 38.5 L8 30.4 A16.5 16.5 0 0 1 22 5 Z" fill="#16B8C4" stroke="#16B8C4"/></g><path d="M28.5 36.5 L33 31.5 H39.5 L44 36.5 L39.5 41.5 H33 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M33 31.5 L28.5 36.5 L33 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M39.5 31.5 L44 36.5 L39.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M33 31.5 L28.5 36.5 L33 41.5" fill="none" stroke="#16B8C4"/><path d="M39.5 31.5 L44 36.5 L39.5 41.5" fill="none" stroke="#16B8C4"/></g></g></svg>`,
  parts: {face1: null, mark: null},
  motion: [{verb: "pop", part: "face1", scale: 1.1, origin: "10% 95%", sfx: "pop"}, {verb: "pop", part: "mark", scale: 1.18, sfx: "pair", beats: 2, gap: 190, delay: 150}],
};
