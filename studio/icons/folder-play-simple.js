// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "folder-play-simple",
  label: "Folder play simple",
  group: "Folder types",
  story: "Slides out and back, then pops",
  color: "#FFB431",
  accent: "#2FC274",
  body: "paper",
  size: 1.2,
  simple: "folder-play",
  line: `<g data-part="front"><path class="s n" d="M25.5 38 L8.53 37.98 L7.61 37.78 L6.75 37.4 L5.99 36.84 L5.36 36.15 L4.72 34.89 L4.5 33.5 L4.52 10.53 L4.89 9.17 L5.66 7.99 L6.75 7.1 L7.61 6.72 L9 6.5 L16.76 6.52 L18.1 6.88 L19.27 7.62 L19.9 8.3 L22.7 12 L36.97 12.02 L37.89 12.22 L38.75 12.6 L39.51 13.16 L40.14 13.85 L40.78 15.11 L40.98 16.03 L41 27 L40.21 26.87 L39.46 26.52 L34.66 23.6 L33.41 23.24 L32.08 23 L30.83 23.16 L29.62 23.51 L28.49 24.06 L27.52 24.85 L26.76 25.86 L26.1 26.92 L25.78 28.18 L25.6 30.69 L25.69 35.02 L25.61 36.99 Z"/><path d="M25.5 38 L8.51 37.97 L7.56 37.76 L6.68 37.36 L6.09 36.93 L5.73 36.59 L5.14 35.82 L4.82 35.17 L4.66 34.7 L4.53 33.99 L4.5 33.5 L4.51 10.76 L4.66 9.8 L5.02 8.89 L5.28 8.47 L5.73 7.91 L6.47 7.28 L7.11 6.92 L7.56 6.74 L8.03 6.61 L8.76 6.51 L16.3 6.5 L17.03 6.56 L17.51 6.67 L18.2 6.92 L18.84 7.29 L19.41 7.75 L19.9 8.3 L22.7 12 L36.74 12.01 L37.7 12.16 L38.39 12.42 L38.82 12.64 L39.59 13.23 L40.22 13.97 L40.68 14.83 L40.94 15.77 L41 16.5 L41 27.25"/></g><g data-part="mark"><path class="s ac" d="M32 29.4 L43.8 36.5 L32 43.6 Z"/></g>`,
  glyph: `<g data-part="front"><path class="b" d="M4.5 33.5V11A4.5 4.5 0 0 1 9 6.5h7.3a4.5 4.5 0 0 1 3.6 1.8l2.8 3.7h13.8A4.5 4.5 0 0 1 41 16.5V33.5a4.5 4.5 0 0 1-4.5 4.5h-27.5A4.5 4.5 0 0 1 4.5 33.5Z"/></g><path class="gap b" d="M32 29.4 L43.8 36.5 L32 43.6 Z"/><g data-part="mark"><path class="i" d="M32 29.4 L43.8 36.5 L32 43.6 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="front"><path d="M4.5 33.5V11A4.5 4.5 0 0 1 9 6.5h7.3a4.5 4.5 0 0 1 3.6 1.8l2.8 3.7h13.8A4.5 4.5 0 0 1 41 16.5V33.5a4.5 4.5 0 0 1-4.5 4.5h-27.5A4.5 4.5 0 0 1 4.5 33.5Z" fill="#FFB431" stroke="#FFB431"/></g><path d="M32 29.4 L43.8 36.5 L32 43.6 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M32 29.4 L43.8 36.5 L32 43.6 Z" fill="none" stroke="#2FC274"/></g></g></svg>`,
  parts: {front: null, mark: null},
  motion: [{verb: "slide", part: "front", by: [0, -2], hold: 60, material: "paper"}, {part: "mark", verb: "pop", scale: 1.3, sfx: "play", delay: 150}],
};
