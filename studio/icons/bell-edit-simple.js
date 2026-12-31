// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bell-edit-simple",
  label: "Bell edit simple",
  group: "Reminders",
  story: "Bell swings, pencil scribbles",
  color: "#FFB020",
  accent: "#5B7CFF",
  body: "metal",
  size: 0.8,
  simple: "bell-edit",
  line: `<g data-part="bell"><path class="s n" d="M33.25 25.69 L32.1 23.52 L32.07 16.15 L31.81 14.35 L31.31 12.67 L30.37 10.75 L29.08 9.07 L28.16 8.19 L27.49 7.67 L26.01 6.79 L24.79 6.27 L23.47 5.89 L22.08 5.66 L21.1 5.59 L20.1 5.59 L18.65 5.72 L17.28 6 L16 6.43 L15.19 6.79 L14.06 7.43 L13.04 8.19 L12.12 9.07 L11.31 10.04 L10.62 11.11 L10.05 12.27 L9.61 13.5 L9.23 15.24 L9.11 16.61 L9.1 23.52 L4.96 31.34 L27.8 31.34 L28.38 31.01 L28.72 30.55 L28.97 30.39 L30.19 29.18 L30.35 28.92 L30.81 28.58 L31.4 27.86 L31.66 27.71 L32.07 27.18 L33.08 26.27 Z"/><path d="M33.25 25.69 L32.1 23.52 L32.08 16.37 L31.93 14.99 L31.58 13.45 L31.29 12.62 L30.95 11.81 L30.55 11.05 L30.09 10.32 L29.58 9.63 L29.01 8.99 L27.9 7.98 L27.02 7.36 L26.07 6.82 L25.05 6.37 L24.18 6.08 L23.05 5.8 L22.09 5.66 L20.85 5.58 L19.84 5.6 L18.86 5.69 L17.69 5.9 L16.58 6.21 L15.53 6.63 L14.74 7.02 L13.82 7.6 L12.96 8.26 L12.19 8.99 L11.24 10.14 L10.45 11.43 L9.83 12.82 L9.4 14.32 L9.2 15.44 L9.11 16.61 L9.1 23.52 L4.96 31.34 L27.8 31.34"/><path d="M16 37.32 L16.52 38.09 L17.15 38.73 L17.89 39.23 L18.71 39.6 L19.86 39.86 L20.85 39.9 L21.81 39.78 L22.7 39.52"/></g><g data-part="mark"><path class="s ac" d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z"/></g>`,
  glyph: `<g data-part="bell"><path class="b" d="M20.6 5.58 C13.7 5.58 9.1 10.64 9.1 17.08 L9.1 23.52 L4.96 31.34 L36.24 31.34 L32.1 23.52 L32.1 17.08 C32.1 10.64 27.5 5.58 20.6 5.58 Z"/><path class="i" d="M16 37.32 C16.92 38.98 18.58 39.9 20.6 39.9 C22.62 39.9 24.28 38.98 25.2 37.32"/></g><path class="gap b" d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z"/><g data-part="mark"><path class="i" d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="bell"><path d="M20.6 5.58 C13.7 5.58 9.1 10.64 9.1 17.08 L9.1 23.52 L4.96 31.34 L36.24 31.34 L32.1 23.52 L32.1 17.08 C32.1 10.64 27.5 5.58 20.6 5.58 Z" fill="#FFB020" stroke="#FFB020"/><path d="M16 37.32 C16.92 38.98 18.58 39.9 20.6 39.9 C22.62 39.9 24.28 38.98 25.2 37.32" fill="none" stroke="#FFB020"/></g><path d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {bell: null, mark: null},
  motion: [{verb: "ring", part: "bell", pivot: [20.6, 7], amp: 9, cycles: 2, tone: "bell", pitch: 1180}, {verb: "ring", part: "mark", pivot: [43.5, 8.3], style: "rattle", amp: 10, cycles: 4, tone: "none", sfx: "write", delay: 150}],
};
