// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "folder-edit-simple",
  label: "Folder edit simple",
  group: "Folder types",
  story: "Slides out and back, then shakes",
  color: "#FFB431",
  accent: "#5B7CFF",
  body: "paper",
  size: 1.2,
  simple: "folder-edit",
  line: `<g data-part="front"><path class="s n" d="M22.5 38 L8.53 37.98 L7.61 37.78 L6.35 37.14 L5.66 36.51 L5.1 35.75 L4.72 34.89 L4.5 33.5 L4.5 11 L4.72 9.61 L5.36 8.35 L5.99 7.66 L6.75 7.1 L7.61 6.72 L8.53 6.52 L16.3 6.5 L17.22 6.6 L18.52 7.08 L19.6 7.94 L22.7 12 L36.97 12.02 L37.89 12.22 L39.15 12.86 L39.84 13.49 L40.4 14.25 L40.78 15.11 L40.98 16.03 L41 22.5 L38.6 22.51 L37.43 22.76 L36.32 23.3 L35.32 24.03 L34.43 24.84 L32.96 26.41 L31.67 27.6 L31.13 28.25 L28.42 30.95 L27.19 32.06 L24.39 34.9 L23.81 35.84 L23.31 36.86 Z"/><path d="M22.75 38 L8.51 37.97 L7.56 37.76 L6.89 37.48 L6.47 37.22 L5.73 36.59 L5.28 36.03 L5.02 35.61 L4.66 34.7 L4.53 33.99 L4.5 33.5 L4.51 10.76 L4.66 9.8 L5.02 8.89 L5.57 8.09 L6.09 7.57 L6.68 7.14 L7.11 6.92 L7.8 6.66 L8.51 6.53 L16.3 6.5 L17.03 6.56 L17.51 6.67 L18.2 6.92 L18.84 7.29 L19.41 7.75 L19.9 8.3 L22.7 12 L36.5 12 L37.23 12.06 L38.17 12.32 L38.82 12.64 L39.22 12.92 L39.93 13.59 L40.48 14.39 L40.84 15.3 L40.97 16.01 L41 16.5 L41 22.5"/></g><g data-part="mark"><path class="s ac" d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z"/></g>`,
  glyph: `<g data-part="front"><path class="b" d="M4.5 33.5V11A4.5 4.5 0 0 1 9 6.5h7.3a4.5 4.5 0 0 1 3.6 1.8l2.8 3.7h13.8A4.5 4.5 0 0 1 41 16.5V33.5a4.5 4.5 0 0 1-4.5 4.5h-27.5A4.5 4.5 0 0 1 4.5 33.5Z"/></g><path class="gap b" d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z"/><g data-part="mark"><path class="i" d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="front"><path d="M4.5 33.5V11A4.5 4.5 0 0 1 9 6.5h7.3a4.5 4.5 0 0 1 3.6 1.8l2.8 3.7h13.8A4.5 4.5 0 0 1 41 16.5V33.5a4.5 4.5 0 0 1-4.5 4.5h-27.5A4.5 4.5 0 0 1 4.5 33.5Z" fill="#FFB431" stroke="#FFB431"/></g><path d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {front: null, mark: null},
  motion: [{verb: "slide", part: "front", by: [0, -2], hold: 60, material: "paper"}, {verb: "ring", part: "mark", pivot: [42.9, 30.3], style: "rattle", amp: 10, cycles: 4, tone: "none", sfx: "write", delay: 150}],
};
