// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "message-circle-heart-simple",
  label: "Message circle heart simple",
  group: "Round messages",
  story: "Bubble pops, heart beats",
  color: "#5B7CFF",
  body: "ui",
  size: 0.9,
  simple: "message-circle-heart",
  line: `<g data-part="face1"><path class="s n" d="M23.3 37.95 L20.82 37.95 L18.37 37.58 L16 36.84 L14.2 36 L5.8 38.5 L8 30.4 L7.03 28.66 L6.27 26.81 L5.75 24.89 L5.45 22.92 L5.4 20.92 L5.68 18.44 L6.17 16.51 L6.88 14.65 L7.82 12.89 L9.28 10.87 L10.65 9.42 L12.19 8.15 L13.87 7.08 L16.14 6.04 L18.04 5.45 L20.5 5.06 L22.5 5.01 L23.98 5.11 L25.94 5.46 L27.37 5.87 L29.21 6.62 L30.52 7.33 L31.77 8.15 L32.93 9.08 L34.01 10.11 L35.29 11.62 L36.13 12.85 L36.85 14.16 L37.45 15.52 L37.93 16.93 L38.28 18.38 L38.53 20.35 L38.55 22.34 L38.24 24.8 L36.46 25.32 L35.58 25.06 L33.77 24.91 L31.91 25.03 L30.97 25.2 L28.29 26.28 L27.46 26.8 L25.98 28.08 L24.76 29.63 L23.86 31.37 L23.55 32.3 L23.31 33.24 L23.03 35.13 L23.21 37.04 Z"/><path d="M23.09 37.97 L21.85 38 L20.85 37.95 L19.61 37.82 L18.39 37.58 L17.18 37.26 L16.24 36.93 L15.32 36.55 L14.2 36 L5.8 38.5 L8 30.4 L7.25 29.1 L6.62 27.75 L6.12 26.34 L5.75 24.89 L5.5 23.41 L5.39 21.67 L5.45 20.17 L5.63 18.69 L5.96 17.23 L6.32 16.04 L6.88 14.65 L7.57 13.32 L8.37 12.05 L9.12 11.06 L9.94 10.12 L11.02 9.09 L11.99 8.3 L13.02 7.59 L14.09 6.96 L15.21 6.41 L16.37 5.95 L17.8 5.52 L19.02 5.25 L20.26 5.08 L21.5 5 L23 5.03 L24.24 5.14 L25.47 5.35 L26.92 5.73 L28.09 6.14 L29.24 6.64 L30.34 7.22 L31.39 7.88 L32.4 8.63 L33.34 9.44 L34.22 10.33 L35.03 11.28 L35.76 12.28 L36.54 13.56 L37.1 14.68 L37.57 15.83 L37.95 17.02 L38.25 18.23 L38.45 19.46 L38.55 20.7 L38.56 22.2 L38.46 23.44 L38.27 24.67"/></g><g data-part="mark"><path class="s ac" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M22 5 A16.5 16.5 0 1 1 14.2 36 L5.8 38.5 L8 30.4 A16.5 16.5 0 0 1 22 5 Z"/></g><path class="gap b" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/><g data-part="mark"><path class="i" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M22 5 A16.5 16.5 0 1 1 14.2 36 L5.8 38.5 L8 30.4 A16.5 16.5 0 0 1 22 5 Z" fill="#5B7CFF" stroke="#5B7CFF"/></g><path d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {face1: null, mark: null},
  motion: [{verb: "pop", part: "face1", scale: 1.1, origin: "10% 95%", sfx: "heartbeat"}, {verb: "pop", part: "mark", scale: 1.28, beats: 2, gap: 190, tone: "beat", delay: 150, sfx: "none"}],
};
