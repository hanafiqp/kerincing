// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "folder-shield-simple",
  label: "Folder shield simple",
  group: "Folder types",
  story: "Slides out and back, then gets pressed",
  color: "#FFB431",
  accent: "#5B7CFF",
  body: "paper",
  size: 1.2,
  simple: "folder-shield",
  line: `<g data-part="front"><path class="s" d="M22.75 38 L8.51 37.97 L7.56 37.76 L6.89 37.48 L6.47 37.22 L5.73 36.59 L5.28 36.03 L5.02 35.61 L4.66 34.7 L4.53 33.99 L4.5 33.5 L4.51 10.76 L4.66 9.8 L5.02 8.89 L5.57 8.09 L6.09 7.57 L6.68 7.14 L7.11 6.92 L7.8 6.66 L8.51 6.53 L16.3 6.5 L17.03 6.56 L17.51 6.67 L18.2 6.92 L18.84 7.29 L19.41 7.75 L19.9 8.3 L22.7 12 L36.5 12 L37.47 12.11 L38.39 12.42 L39.22 12.92 L39.93 13.59 L40.48 14.39 L40.84 15.3 L40.97 16.01 L41 16.5 L41 22.75"/></g><g data-part="mark"><path class="s ac" d="M36.5 28 L43.8 30.8 V36.4 C43.8 40.8 40.6 43.8 36.5 45.4 C32.4 43.8 29.2 40.8 29.2 36.4 V30.8 Z"/></g>`,
  glyph: `<g data-part="front"><path class="b" d="M4.5 33.5V11A4.5 4.5 0 0 1 9 6.5h7.3a4.5 4.5 0 0 1 3.6 1.8l2.8 3.7h13.8A4.5 4.5 0 0 1 41 16.5V33.5a4.5 4.5 0 0 1-4.5 4.5h-27.5A4.5 4.5 0 0 1 4.5 33.5Z"/></g><path class="gap b" d="M36.5 28 L43.8 30.8 V36.4 C43.8 40.8 40.6 43.8 36.5 45.4 C32.4 43.8 29.2 40.8 29.2 36.4 V30.8 Z"/><g data-part="mark"><path class="i" d="M36.5 28 L43.8 30.8 V36.4 C43.8 40.8 40.6 43.8 36.5 45.4 C32.4 43.8 29.2 40.8 29.2 36.4 V30.8 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="front"><path d="M4.5 33.5V11A4.5 4.5 0 0 1 9 6.5h7.3a4.5 4.5 0 0 1 3.6 1.8l2.8 3.7h13.8A4.5 4.5 0 0 1 41 16.5V33.5a4.5 4.5 0 0 1-4.5 4.5h-27.5A4.5 4.5 0 0 1 4.5 33.5Z" fill="#FFB431" stroke="#FFB431"/></g><path d="M36.5 28 L43.8 30.8 V36.4 C43.8 40.8 40.6 43.8 36.5 45.4 C32.4 43.8 29.2 40.8 29.2 36.4 V30.8 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28 L43.8 30.8 V36.4 C43.8 40.8 40.6 43.8 36.5 45.4 C32.4 43.8 29.2 40.8 29.2 36.4 V30.8 Z" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {front: null, mark: null},
  motion: [{verb: "slide", part: "front", by: [0, -2], hold: 60, material: "paper"}, {part: "mark", verb: "press", depth: 1.8, sfx: "clink", delay: 150}],
};
