// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "folder-archive-simple",
  label: "Folder archive simple",
  group: "Folder types",
  story: "Slides out and back",
  color: "#FFB431",
  accent: "#5B7CFF",
  body: "paper",
  size: 1.2,
  simple: "folder-archive",
  line: `<g data-part="front"><path class="s n" d="M22 38 L8.53 37.98 L7.61 37.78 L6.35 37.14 L5.66 36.51 L5.1 35.75 L4.72 34.89 L4.5 33.5 L4.5 11 L4.72 9.61 L5.1 8.75 L5.66 7.99 L6.75 7.1 L7.61 6.72 L8.53 6.52 L16.3 6.5 L17.22 6.6 L18.52 7.08 L19.6 7.94 L22.7 12 L36.5 12 L37.44 12.1 L38.75 12.6 L39.84 13.49 L40.61 14.67 L40.98 16.03 L41 22.5 L39.67 23.06 L27.97 23.05 L26.5 23.2 L25.21 23.72 L24.01 24.44 L23.01 25.4 L22.33 26.61 L21.83 27.91 L21.64 29.31 L21.66 34.51 L21.9 36.86 Z"/><path d="M22.25 38 L9 38 L8.27 37.94 L7.33 37.68 L6.47 37.22 L5.73 36.59 L5.28 36.03 L5.02 35.61 L4.66 34.7 L4.53 33.99 L4.5 33.5 L4.51 10.76 L4.66 9.8 L5.02 8.89 L5.57 8.09 L6.09 7.57 L6.68 7.14 L7.11 6.92 L7.8 6.66 L8.51 6.53 L16.3 6.5 L17.03 6.56 L17.51 6.67 L18.2 6.92 L18.84 7.29 L19.41 7.75 L19.9 8.3 L22.7 12 L36.5 12 L37.47 12.11 L38.39 12.42 L39.22 12.92 L39.93 13.59 L40.48 14.39 L40.84 15.3 L40.97 16.01 L41 16.5 L41 22.75"/></g><g data-part="mark"><path class="s ac" d="M28 29.4 H45 V35 H28 Z"/><path class="liq" d="M30 35 V44 H43 V35"/></g>`,
  glyph: `<g data-part="front"><path class="b" d="M4.5 33.5V11A4.5 4.5 0 0 1 9 6.5h7.3a4.5 4.5 0 0 1 3.6 1.8l2.8 3.7h13.8A4.5 4.5 0 0 1 41 16.5V33.5a4.5 4.5 0 0 1-4.5 4.5h-27.5A4.5 4.5 0 0 1 4.5 33.5Z"/></g><path class="gap b" d="M28 29.4 H45 V35 H28 Z"/><path class="gap i" d="M30 35 V44 H43 V35"/><g data-part="mark"><path class="i" d="M28 29.4 H45 V35 H28 Z"/><path class="i" d="M30 35 V44 H43 V35"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="front"><path d="M4.5 33.5V11A4.5 4.5 0 0 1 9 6.5h7.3a4.5 4.5 0 0 1 3.6 1.8l2.8 3.7h13.8A4.5 4.5 0 0 1 41 16.5V33.5a4.5 4.5 0 0 1-4.5 4.5h-27.5A4.5 4.5 0 0 1 4.5 33.5Z" fill="#FFB431" stroke="#FFB431"/></g><path d="M28 29.4 H45 V35 H28 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M30 35 V44 H43 V35" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M28 29.4 H45 V35 H28 Z" fill="none" stroke="#5B7CFF"/><path d="M30 35 V44 H43 V35" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {front: null, mark: null},
  motion: [{verb: "slide", part: "front", by: [0, -2], hold: 60, material: "paper"}, {part: "mark", verb: "slide", by: [0, 2.0999999999999996], hold: 70, sfx: "tuck", delay: 150}],
};
