// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "message-circle-edit-simple",
  label: "Message circle edit simple",
  group: "Round messages",
  story: "Bubble pops, pencil scribbles",
  color: "#16B8C4",
  body: "ui",
  size: 0.9,
  simple: "message-circle-edit",
  line: `<g data-part="face1"><path class="s n" d="M22.81 37.98 L20.82 37.95 L18.37 37.58 L16 36.84 L14.2 36 L5.8 38.5 L8 30.4 L7.03 28.66 L6.27 26.81 L5.65 24.4 L5.42 22.42 L5.43 20.42 L5.68 18.44 L6.32 16.04 L7.1 14.2 L8.37 12.05 L9.6 10.49 L11.02 9.09 L12.6 7.87 L14.76 6.62 L16.61 5.87 L18.53 5.35 L20.5 5.06 L22.99 5.03 L24.97 5.26 L27.37 5.87 L29.21 6.62 L31.36 7.86 L32.93 9.08 L34.35 10.47 L35.58 12.02 L36.85 14.16 L37.45 15.52 L37.93 16.93 L38.43 19.36 L38.56 20.85 L38.55 22.34 L36.43 23.2 L35.49 23.82 L29 30.36 L27.93 31.33 L24.98 34.37 L24.27 35.14 L23.71 36.02 L23.31 36.96 Z"/><path d="M22.85 37.98 L21.6 37.99 L20.6 37.93 L19.37 37.78 L18.39 37.58 L17.18 37.26 L16.24 36.93 L15.32 36.55 L14.2 36 L5.8 38.5 L8 30.4 L7.25 29.1 L6.62 27.75 L6.12 26.34 L5.75 24.89 L5.5 23.41 L5.4 21.92 L5.43 20.42 L5.59 18.94 L5.83 17.71 L6.17 16.51 L6.68 15.11 L7.21 13.98 L7.82 12.89 L8.51 11.85 L9.44 10.68 L10.29 9.77 L11.21 8.92 L12.19 8.15 L13.23 7.46 L14.31 6.84 L15.44 6.31 L16.61 5.87 L17.8 5.52 L19.02 5.25 L20.26 5.08 L21.5 5 L22.75 5.01 L23.99 5.11 L25.22 5.3 L26.44 5.59 L27.63 5.96 L28.78 6.43 L29.9 6.98 L30.98 7.61 L32 8.32 L32.97 9.11 L33.87 9.97 L34.71 10.89 L35.48 11.88 L36.16 12.91 L36.77 14 L37.3 15.13 L37.73 16.3 L38.08 17.5 L38.34 18.72 L38.5 19.96 L38.57 21.2 L38.55 22.45"/></g><g data-part="mark"><path class="s ac" d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z"/></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M22 5 A16.5 16.5 0 1 1 14.2 36 L5.8 38.5 L8 30.4 A16.5 16.5 0 0 1 22 5 Z"/></g><path class="gap b" d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z"/><g data-part="mark"><path class="i" d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M22 5 A16.5 16.5 0 1 1 14.2 36 L5.8 38.5 L8 30.4 A16.5 16.5 0 0 1 22 5 Z" fill="#16B8C4" stroke="#16B8C4"/></g><path d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z" fill="none" stroke="#16B8C4"/></g></g></svg>`,
  parts: {face1: null, mark: null},
  motion: [{verb: "pop", part: "face1", scale: 1.1, origin: "10% 95%", sfx: "pop"}, {verb: "ring", part: "mark", pivot: [32.7, 17.1], style: "rattle", amp: 10, cycles: 4, tone: "none", sfx: "write", delay: 150}],
};
