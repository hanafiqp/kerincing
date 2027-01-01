// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "message-circle-play-simple",
  label: "Message circle play simple",
  group: "Round messages",
  story: "Bubble pops, play pops",
  color: "#16B8C4",
  body: "ui",
  size: 0.9,
  simple: "message-circle-play",
  line: `<g data-part="face1"><path class="s n" d="M25.27 37.69 L23.8 37.91 L22.31 38 L20.82 37.95 L19.34 37.77 L17.89 37.46 L16.46 37.02 L14.2 36 L5.8 38.5 L8 30.4 L7.03 28.66 L6.27 26.81 L5.75 24.89 L5.45 22.92 L5.39 21.42 L5.52 19.43 L5.89 17.47 L6.5 15.57 L7.32 13.75 L8.37 12.05 L9.6 10.49 L11.4 8.76 L13.44 7.33 L15.21 6.41 L17.08 5.72 L19.02 5.25 L21 5.02 L23.49 5.06 L25.45 5.35 L27.37 5.87 L29.65 6.84 L31.36 7.86 L32.93 9.08 L34.35 10.47 L35.58 12.02 L36.62 13.72 L37.45 15.52 L38.06 17.41 L38.43 19.36 L38.57 21.34 L38.47 23.33 L38.13 25.28 L37.37 25.21 L34.62 23.61 L33.55 23.19 L32.47 23.05 L31.4 23.09 L29.33 23.59 L28.42 24.11 L27.61 24.78 L26.91 25.57 L26.35 26.47 L25.94 27.45 L25.69 28.49 L25.62 29.58 L25.69 34.33 L25.6 36.82 Z"/><path d="M25.56 37.63 L24.09 37.88 L22.6 37.99 L21.1 37.97 L19.61 37.82 L18.14 37.53 L16.71 37.1 L15.32 36.55 L14.2 36 L5.8 38.5 L8 30.4 L7.25 29.1 L6.62 27.75 L6.12 26.34 L5.75 24.89 L5.5 23.41 L5.4 21.92 L5.43 20.42 L5.59 18.94 L5.83 17.71 L6.17 16.51 L6.68 15.11 L7.21 13.98 L7.82 12.89 L8.51 11.85 L9.44 10.68 L10.29 9.77 L11.21 8.92 L12.19 8.15 L13.44 7.33 L14.54 6.73 L15.9 6.13 L17.08 5.72 L18.29 5.4 L19.76 5.14 L21 5.02 L22.5 5.01 L23.74 5.08 L25.22 5.3 L26.68 5.66 L27.86 6.05 L29.01 6.53 L30.12 7.1 L31.19 7.74 L32.2 8.47 L33.34 9.44 L34.22 10.33 L35.18 11.47 L35.9 12.49 L36.54 13.56 L37.2 14.91 L37.73 16.3 L38.08 17.5 L38.34 18.72 L38.5 19.96 L38.57 21.45 L38.53 22.7 L38.35 24.18 L38.1 25.4"/></g><g data-part="mark"><path class="s ac" d="M32 29.4 L43.8 36.5 L32 43.6 Z"/></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M22 5 A16.5 16.5 0 1 1 14.2 36 L5.8 38.5 L8 30.4 A16.5 16.5 0 0 1 22 5 Z"/></g><path class="gap b" d="M32 29.4 L43.8 36.5 L32 43.6 Z"/><g data-part="mark"><path class="i" d="M32 29.4 L43.8 36.5 L32 43.6 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M22 5 A16.5 16.5 0 1 1 14.2 36 L5.8 38.5 L8 30.4 A16.5 16.5 0 0 1 22 5 Z" fill="#16B8C4" stroke="#16B8C4"/></g><path d="M32 29.4 L43.8 36.5 L32 43.6 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M32 29.4 L43.8 36.5 L32 43.6 Z" fill="none" stroke="#16B8C4"/></g></g></svg>`,
  parts: {face1: null, mark: null},
  motion: [{verb: "pop", part: "face1", scale: 1.1, origin: "10% 95%", sfx: "pop"}, {part: "mark", verb: "pop", scale: 1.2, sfx: "play", delay: 150}],
};
