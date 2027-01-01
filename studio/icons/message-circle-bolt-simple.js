// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "message-circle-bolt-simple",
  label: "Message circle bolt simple",
  group: "Round messages",
  story: "Bubble pops, bolt zaps",
  color: "#16B8C4",
  body: "ui",
  size: 0.9,
  simple: "message-circle-bolt",
  line: `<g data-part="face1"><path class="s n" d="M24.78 37.78 L23.3 37.95 L21.82 38 L19.34 37.77 L17.89 37.46 L16.46 37.02 L14.2 36 L5.8 38.5 L8 30.4 L7.03 28.66 L6.27 26.81 L5.65 24.4 L5.42 22.42 L5.43 20.42 L5.68 18.44 L6.32 16.04 L7.1 14.2 L8.09 12.47 L9.28 10.87 L10.65 9.42 L12.19 8.15 L13.87 7.08 L15.67 6.22 L18.04 5.45 L20.01 5.11 L22.5 5.01 L24.48 5.18 L26.42 5.58 L28.3 6.22 L30.09 7.08 L32.16 8.44 L33.66 9.75 L34.99 11.23 L36.38 13.28 L37.06 14.61 L37.63 15.99 L38.28 18.38 L38.49 19.86 L38.57 21.34 L37.43 21.83 L36.36 22.1 L35.36 22.65 L34.45 23.36 L33.65 24.22 L31.23 27.29 L30.19 28.46 L29.3 29.66 L26.39 33.1 L25.97 33.79 L25.7 34.53 L25.31 36.1 L25.2 36.91 Z"/><path d="M25.07 37.72 L23.59 37.93 L22.35 38 L20.85 37.95 L19.37 37.78 L18.14 37.53 L16.71 37.1 L15.32 36.55 L14.2 36 L5.8 38.5 L8 30.4 L7.25 29.1 L6.62 27.75 L6.12 26.34 L5.8 25.13 L5.54 23.66 L5.41 22.17 L5.4 20.92 L5.52 19.43 L5.73 18.2 L5.96 17.23 L6.32 16.04 L6.68 15.11 L7.21 13.98 L7.82 12.89 L8.37 12.05 L9.12 11.06 L9.94 10.12 L10.84 9.25 L11.79 8.45 L12.81 7.73 L13.87 7.08 L15.21 6.41 L16.37 5.95 L17.56 5.58 L18.78 5.3 L20.01 5.11 L21.25 5.01 L22.75 5.01 L23.99 5.11 L25.22 5.3 L26.44 5.59 L27.63 5.96 L28.78 6.43 L29.9 6.98 L30.98 7.61 L32 8.32 L32.97 9.11 L33.87 9.97 L34.71 10.89 L35.48 11.88 L36.16 12.91 L36.77 14 L37.3 15.13 L37.73 16.3 L38.08 17.5 L38.34 18.72 L38.5 19.96 L38.57 21.45"/></g><g data-part="mark"><path d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2"/></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M22 5 A16.5 16.5 0 1 1 14.2 36 L5.8 38.5 L8 30.4 A16.5 16.5 0 0 1 22 5 Z"/></g><path class="gap i" d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2"/><g data-part="mark"><path class="i" d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M22 5 A16.5 16.5 0 1 1 14.2 36 L5.8 38.5 L8 30.4 A16.5 16.5 0 0 1 22 5 Z" fill="#16B8C4" stroke="#16B8C4"/></g><path d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2" fill="none" stroke="#16B8C4"/></g></g></svg>`,
  parts: {face1: null, mark: null},
  motion: [{verb: "pop", part: "face1", scale: 1.1, origin: "10% 95%", sfx: "pop"}, {verb: "pop", part: "mark", scale: 1.25, sfx: "zap", delay: 150}],
};
