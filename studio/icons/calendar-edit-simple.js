// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "calendar-edit-simple",
  label: "Calendar edit simple",
  group: "Plans on the calendar",
  story: "Slides out and back, then shakes",
  color: "#FF6B5E",
  accent: "#5B7CFF",
  body: "paper",
  size: 0.8,
  simple: "calendar-edit",
  line: `<g data-part="page"><path class="s n" d="M22.5 41 L11.5 41 L10.01 40.84 L8.59 40.37 L7.31 39.6 L6.21 38.58 L5.61 37.78 L4.94 36.45 L4.66 35.49 L4.52 34.5 L4.5 15 L4.66 13.51 L4.94 12.55 L5.61 11.22 L6.21 10.42 L6.92 9.71 L7.72 9.11 L8.59 8.63 L9.53 8.28 L11 8.02 L31.5 8 L32.5 8.07 L33.95 8.44 L35.28 9.11 L36.45 10.05 L37.39 11.22 L37.87 12.09 L38.22 13.03 L38.48 14.5 L38.5 22 L37.24 22.84 L36.12 23.4 L35.12 24.15 L32.79 26.58 L30.35 28.91 L24.86 34.47 L24.15 35.35 L23.5 36.34 L23.14 37.42 L22.8 39.7 Z"/><path d="M22.5 41 L11.5 41 L10.75 40.96 L10.01 40.84 L9.29 40.64 L8.59 40.37 L7.93 40.02 L7.31 39.6 L6.73 39.12 L6.21 38.58 L5.75 37.99 L5.36 37.35 L5.03 36.68 L4.72 35.73 L4.57 35 L4.5 34.25 L4.5 14.75 L4.66 13.51 L5.03 12.32 L5.48 11.43 L6.21 10.42 L7.11 9.55 L7.72 9.11 L8.37 8.74 L9.53 8.28 L10.26 8.11 L11 8.02 L31.75 8 L32.99 8.16 L33.95 8.44 L34.63 8.74 L35.49 9.25 L36.08 9.71 L36.62 10.23 L37.1 10.81 L37.52 11.43 L37.87 12.09 L38.14 12.79 L38.39 13.76 L38.5 14.75 L38.5 22.25"/><path d="M4.5 18.5 H38.5 M13.5 4 V11.5 M29.5 4 V11.5"/></g><g data-part="mark"><path class="s ac" d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z"/></g>`,
  glyph: `<g data-part="page"><path class="b" d="M11.5 8 H31.5 A7 7 0 0 1 38.5 15 V34 A7 7 0 0 1 31.5 41 H11.5 A7 7 0 0 1 4.5 34 V15 A7 7 0 0 1 11.5 8 Z"/><path class="i" d="M13.5 4 L13.5 8"/><path class="i" d="M29.5 4 L29.5 8"/><path class="ko i" d="M4.5 18.5 H38.5"/><path class="ko i" d="M13.5 8 L13.5 11.5"/><path class="ko i" d="M29.5 8 L29.5 11.5"/></g><path class="gap b" d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z"/><g data-part="mark"><path class="i" d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="page"><path d="M11.5 8 H31.5 A7 7 0 0 1 38.5 15 V34 A7 7 0 0 1 31.5 41 H11.5 A7 7 0 0 1 4.5 34 V15 A7 7 0 0 1 11.5 8 Z" fill="#FF6B5E" stroke="#FF6B5E"/><path d="M13.5 4 L13.5 8" fill="none" stroke="#FF6B5E"/><path d="M29.5 4 L29.5 8" fill="none" stroke="#FF6B5E"/><path d="M4.5 18.5 H38.5" fill="none" stroke="#fff"/><path d="M13.5 8 L13.5 11.5" fill="none" stroke="#fff"/><path d="M29.5 8 L29.5 11.5" fill="none" stroke="#fff"/></g><path d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {page: null, mark: null},
  motion: [{verb: "slide", part: "page", by: [0, -2], hold: 60, material: "paper"}, {verb: "ring", part: "mark", pivot: [42.7, 30.5], style: "rattle", amp: 10, cycles: 4, tone: "none", sfx: "write", delay: 150}],
};
