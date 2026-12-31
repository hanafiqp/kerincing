// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "message-circle-plus-simple",
  label: "Message circle plus simple",
  group: "Round messages",
  story: "Bubble pops, plus spins in",
  color: "#16B8C4",
  body: "ui",
  size: 0.9,
  simple: "message-circle-plus",
  line: `<g data-part="face1"><path class="s n" d="M22.81 37.98 L20.82 37.95 L18.37 37.58 L16 36.84 L14.2 36 L5.8 38.5 L8 30.4 L7.03 28.66 L6.27 26.81 L5.75 24.89 L5.45 22.92 L5.39 21.42 L5.52 19.43 L5.89 17.47 L6.5 15.57 L7.32 13.75 L8.37 12.05 L9.6 10.49 L11.4 8.76 L13.44 7.33 L15.21 6.41 L17.56 5.58 L19.51 5.17 L21.5 5 L23.98 5.11 L25.94 5.46 L28.3 6.22 L30.09 7.08 L32.16 8.44 L33.66 9.75 L34.99 11.23 L35.86 12.44 L36.85 14.16 L37.45 15.52 L37.93 16.93 L38.28 18.38 L38.53 20.35 L38.57 21.84 L38.47 23.33 L36.53 23.2 L35.56 23.23 L34.61 23.44 L33.7 23.8 L32.1 24.91 L31.43 25.62 L30.89 26.46 L30.51 27.4 L30.22 28.33 L29.96 30.17 L28.9 30.15 L27.89 30.32 L26.95 30.65 L25.28 31.71 L24.58 32.41 L24.03 33.21 L23.28 35.02 L23.21 36.96 Z"/><path d="M23.09 37.97 L21.85 38 L20.85 37.95 L19.61 37.82 L18.39 37.58 L17.18 37.26 L16.24 36.93 L15.32 36.55 L14.2 36 L5.8 38.5 L8 30.4 L7.25 29.1 L6.62 27.75 L6.12 26.34 L5.75 24.89 L5.5 23.41 L5.4 21.92 L5.43 20.42 L5.59 18.94 L5.83 17.71 L6.17 16.51 L6.68 15.11 L7.21 13.98 L7.82 12.89 L8.66 11.65 L9.6 10.49 L10.47 9.59 L11.4 8.76 L12.39 8.01 L13.44 7.33 L14.54 6.73 L15.67 6.22 L16.84 5.79 L18.04 5.45 L19.27 5.21 L20.5 5.06 L21.75 5 L23.25 5.04 L24.49 5.18 L25.71 5.41 L26.92 5.73 L28.09 6.14 L29.24 6.64 L30.55 7.35 L31.6 8.03 L32.59 8.78 L33.52 9.61 L34.38 10.51 L35.18 11.47 L35.9 12.49 L36.54 13.56 L37.1 14.68 L37.57 15.83 L37.95 17.02 L38.25 18.23 L38.45 19.46 L38.55 20.7 L38.57 21.95 L38.49 23.19"/></g><g data-part="mark"><path d="M36.5 29.5 V43.5 M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M22 5 A16.5 16.5 0 1 1 14.2 36 L5.8 38.5 L8 30.4 A16.5 16.5 0 0 1 22 5 Z"/></g><path class="gap i" d="M36.5 29.5 V43.5"/><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M36.5 29.5 V43.5"/><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M22 5 A16.5 16.5 0 1 1 14.2 36 L5.8 38.5 L8 30.4 A16.5 16.5 0 0 1 22 5 Z" fill="#16B8C4" stroke="#16B8C4"/></g><path d="M36.5 29.5 V43.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 29.5 V43.5" fill="none" stroke="#16B8C4"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#16B8C4"/></g></g></svg>`,
  parts: {face1: null, mark: null},
  motion: [{verb: "pop", part: "face1", scale: 1.1, origin: "10% 95%", sfx: "pop"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 520, sfx: "add", delay: 150}],
};
