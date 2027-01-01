// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "folder-arrow-right-simple",
  label: "Folder arrow right simple",
  group: "Folder types",
  story: "Slides out and back",
  color: "#FFB431",
  accent: "#3F9BFF",
  body: "paper",
  size: 1.2,
  simple: "folder-arrow-right",
  line: `<g data-part="front"><path class="s n" d="M22.5 38 L8.53 37.98 L7.61 37.78 L6.75 37.4 L5.99 36.84 L5.36 36.15 L4.72 34.89 L4.5 33.5 L4.52 10.53 L4.89 9.17 L5.66 7.99 L6.75 7.1 L7.61 6.72 L9 6.5 L16.76 6.52 L18.1 6.88 L19.27 7.62 L19.9 8.3 L22.7 12 L36.97 12.02 L37.89 12.22 L38.75 12.6 L39.51 13.16 L40.14 13.85 L40.78 15.11 L40.98 16.03 L41 25 L39.05 24.32 L38.03 24.13 L37 24.12 L35.98 24.3 L34.08 25.1 L32.54 26.46 L31.98 27.35 L31.53 28.25 L31.06 30.15 L28.96 30.11 L27.81 30.26 L26.64 30.55 L25.65 31.1 L24.77 31.8 L23.95 32.62 L23.38 33.58 L22.98 34.63 L22.67 35.72 L22.65 36.85 Z"/><path d="M22.75 38 L8.51 37.97 L7.56 37.76 L6.89 37.48 L6.47 37.22 L5.73 36.59 L5.28 36.03 L5.02 35.61 L4.66 34.7 L4.53 33.99 L4.5 33.5 L4.51 10.76 L4.66 9.8 L5.02 8.89 L5.28 8.47 L5.73 7.91 L6.47 7.28 L7.11 6.92 L7.56 6.74 L8.03 6.61 L8.76 6.51 L16.3 6.5 L17.03 6.56 L17.51 6.67 L18.2 6.92 L18.84 7.29 L19.41 7.75 L19.9 8.3 L22.7 12 L36.74 12.01 L37.7 12.16 L38.61 12.52 L39.41 13.07 L39.93 13.59 L40.22 13.97 L40.68 14.83 L40.94 15.77 L41 16.5 L41 25"/></g><g data-part="mark"><path class="liq" d="M29 36.5 H43.5 M37.5 30.5 L43.5 36.5 L37.5 42.5"/></g>`,
  glyph: `<g data-part="front"><path class="b" d="M4.5 33.5V11A4.5 4.5 0 0 1 9 6.5h7.3a4.5 4.5 0 0 1 3.6 1.8l2.8 3.7h13.8A4.5 4.5 0 0 1 41 16.5V33.5a4.5 4.5 0 0 1-4.5 4.5h-27.5A4.5 4.5 0 0 1 4.5 33.5Z"/></g><path class="gap i" d="M29 36.5 H43.5"/><path class="gap i" d="M37.5 30.5 L43.5 36.5 L37.5 42.5"/><g data-part="mark"><path class="i" d="M29 36.5 H43.5"/><path class="i" d="M37.5 30.5 L43.5 36.5 L37.5 42.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="front"><path d="M4.5 33.5V11A4.5 4.5 0 0 1 9 6.5h7.3a4.5 4.5 0 0 1 3.6 1.8l2.8 3.7h13.8A4.5 4.5 0 0 1 41 16.5V33.5a4.5 4.5 0 0 1-4.5 4.5h-27.5A4.5 4.5 0 0 1 4.5 33.5Z" fill="#FFB431" stroke="#FFB431"/></g><path d="M29 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M37.5 30.5 L43.5 36.5 L37.5 42.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29 36.5 H43.5" fill="none" stroke="#3F9BFF"/><path d="M37.5 30.5 L43.5 36.5 L37.5 42.5" fill="none" stroke="#3F9BFF"/></g></g></svg>`,
  parts: {front: null, mark: null},
  motion: [{verb: "slide", part: "front", by: [0, -2], hold: 60, material: "paper"}, {part: "mark", verb: "slide", by: [3.4, 0], hold: 70, sfx: "glide", delay: 150}],
};
