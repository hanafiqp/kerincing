// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "message-circle-star-simple",
  label: "Message circle star simple",
  group: "Round messages",
  story: "Bubble pops, star twirls",
  color: "#16B8C4",
  body: "ui",
  size: 0.9,
  simple: "message-circle-star",
  line: `<g data-part="face1"><path class="s n" d="M22.81 37.98 L20.82 37.95 L18.37 37.58 L16 36.84 L14.2 36 L5.8 38.5 L8 30.4 L7.25 29.1 L6.62 27.75 L6.12 26.34 L5.75 24.89 L5.42 22.42 L5.4 20.92 L5.52 19.43 L6.02 16.99 L6.68 15.11 L7.82 12.89 L8.96 11.25 L10.65 9.42 L12.19 8.15 L14.31 6.84 L16.61 5.87 L18.53 5.35 L21 5.02 L23.49 5.06 L25.94 5.46 L28.3 6.22 L30.52 7.33 L32.16 8.44 L34.01 10.11 L35.58 12.02 L36.85 14.16 L37.78 16.46 L38.28 18.38 L38.53 20.35 L38.55 22.34 L35.45 22.34 L34.45 22.55 L33.51 23.03 L32.63 23.58 L31.85 24.27 L31.19 25.09 L30.22 26.91 L29.85 27.79 L26.83 28.37 L25.79 28.76 L24.83 29.31 L23.99 30.01 L23.29 30.83 L22.73 31.75 L22.21 33.82 L22.17 34.89 L22.3 35.95 L22.62 36.98 Z"/><path d="M23.09 37.97 L21.85 38 L20.85 37.95 L19.61 37.82 L18.39 37.58 L17.18 37.26 L16.24 36.93 L15.32 36.55 L14.2 36 L5.8 38.5 L8 30.4 L7.25 29.1 L6.62 27.75 L6.12 26.34 L5.75 24.89 L5.5 23.41 L5.4 21.92 L5.43 20.42 L5.59 18.94 L5.83 17.71 L6.17 16.51 L6.68 15.11 L7.21 13.98 L7.82 12.89 L8.51 11.85 L9.28 10.87 L10.12 9.94 L11.02 9.09 L11.99 8.3 L13.02 7.59 L14.09 6.96 L15.21 6.41 L16.37 5.95 L17.56 5.58 L18.78 5.3 L20.01 5.11 L21.25 5.01 L22.75 5.01 L23.99 5.11 L25.22 5.3 L26.44 5.59 L27.63 5.96 L28.78 6.43 L29.9 6.98 L30.98 7.61 L32 8.32 L32.97 9.11 L33.87 9.97 L34.71 10.89 L35.48 11.88 L36.16 12.91 L36.77 14 L37.3 15.13 L37.73 16.3 L38.08 17.5 L38.34 18.72 L38.5 19.96 L38.57 21.2 L38.55 22.45"/></g><g data-part="mark"><path class="s ac" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M22 5 A16.5 16.5 0 1 1 14.2 36 L5.8 38.5 L8 30.4 A16.5 16.5 0 0 1 22 5 Z"/></g><path class="gap b" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/><g data-part="mark"><path class="i" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M22 5 A16.5 16.5 0 1 1 14.2 36 L5.8 38.5 L8 30.4 A16.5 16.5 0 0 1 22 5 Z" fill="#16B8C4" stroke="#16B8C4"/></g><path d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z" fill="none" stroke="#16B8C4"/></g></g></svg>`,
  parts: {face1: null, mark: null},
  motion: [{verb: "pop", part: "face1", scale: 1.1, origin: "10% 95%", sfx: "pop"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 700, sfx: "sparkle", delay: 150}],
};
