// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "folder-bolt-simple",
  label: "Folder bolt simple",
  group: "Folder types",
  story: "Slides out and back, then pops",
  color: "#FFB431",
  accent: "#5B7CFF",
  body: "paper",
  size: 1.2,
  simple: "folder-bolt",
  line: `<g data-part="front"><path class="s n" d="M25 38 L8.53 37.98 L7.61 37.78 L6.75 37.4 L5.99 36.84 L5.36 36.15 L4.72 34.89 L4.5 33.5 L4.5 11 L4.6 10.06 L5.1 8.75 L5.66 7.99 L6.75 7.1 L7.61 6.72 L9 6.5 L16.76 6.52 L18.1 6.88 L19.27 7.62 L19.9 8.3 L22.7 12 L36.97 12.02 L37.89 12.22 L38.75 12.6 L39.51 13.16 L40.14 13.85 L40.78 15.11 L40.98 16.03 L41 21.5 L39.67 21.74 L38.47 21.63 L37.27 21.82 L36.11 22.21 L35.03 22.88 L34.08 23.73 L26.56 32.92 L25.71 34.46 L25.31 36.18 L25.21 37.07 Z"/><path d="M25.25 38 L8.51 37.97 L7.56 37.76 L6.68 37.36 L5.91 36.77 L5.28 36.03 L4.92 35.39 L4.74 34.94 L4.56 34.23 L4.51 33.74 L4.5 11 L4.56 10.27 L4.82 9.33 L5.28 8.47 L5.73 7.91 L6.28 7.42 L7.11 6.92 L7.8 6.66 L8.51 6.53 L16.79 6.53 L17.51 6.67 L18.2 6.92 L18.84 7.29 L19.41 7.75 L19.9 8.3 L22.7 12 L36.5 12 L37.23 12.06 L38.17 12.32 L38.82 12.64 L39.22 12.92 L39.93 13.59 L40.48 14.39 L40.84 15.3 L40.97 16.01 L41 16.5 L41 21.75"/></g><g data-part="mark"><path class="liq" d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2"/></g>`,
  glyph: `<g data-part="front"><path class="b" d="M4.5 33.5V11A4.5 4.5 0 0 1 9 6.5h7.3a4.5 4.5 0 0 1 3.6 1.8l2.8 3.7h13.8A4.5 4.5 0 0 1 41 16.5V33.5a4.5 4.5 0 0 1-4.5 4.5h-27.5A4.5 4.5 0 0 1 4.5 33.5Z"/></g><path class="gap i" d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2"/><g data-part="mark"><path class="i" d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="front"><path d="M4.5 33.5V11A4.5 4.5 0 0 1 9 6.5h7.3a4.5 4.5 0 0 1 3.6 1.8l2.8 3.7h13.8A4.5 4.5 0 0 1 41 16.5V33.5a4.5 4.5 0 0 1-4.5 4.5h-27.5A4.5 4.5 0 0 1 4.5 33.5Z" fill="#FFB431" stroke="#FFB431"/></g><path d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {front: null, mark: null},
  motion: [{verb: "slide", part: "front", by: [0, -2], hold: 60, material: "paper"}, {verb: "pop", part: "mark", scale: 1.35, sfx: "zap", delay: 150}],
};
