// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "folder-book-simple",
  label: "Folder book simple",
  group: "Folder types",
  story: "Slides out and back, then swings",
  color: "#FFB431",
  accent: "#FF5263",
  body: "paper",
  size: 1.2,
  simple: "folder-book",
  line: `<g data-part="front"><path class="s n" d="M21.5 38 L8.53 37.98 L7.61 37.78 L6.35 37.14 L5.66 36.51 L5.1 35.75 L4.72 34.89 L4.5 33.5 L4.52 10.53 L4.89 9.17 L5.66 7.99 L6.75 7.1 L7.61 6.72 L9 6.5 L16.76 6.52 L18.1 6.88 L19.27 7.62 L19.9 8.3 L22.7 12 L36.97 12.02 L37.89 12.22 L39.15 12.86 L39.84 13.49 L40.4 14.25 L40.78 15.11 L40.98 16.03 L41 23.5 L39.66 24.26 L37.54 24.83 L36.57 25.28 L35.62 24.91 L33.52 24.32 L31.15 23.91 L28.49 23.78 L27.12 23.95 L25.74 24.25 L24.56 24.9 L23.49 25.73 L22.63 26.77 L22.03 27.98 L21.71 29.32 L21.62 33.3 L21.69 35.69 L21.61 36.84 Z"/><path d="M21.5 38 L9 38 L8.27 37.94 L7.33 37.68 L6.47 37.22 L5.73 36.59 L5.28 36.03 L5.02 35.61 L4.66 34.7 L4.53 33.99 L4.5 33.5 L4.51 10.76 L4.66 9.8 L5.02 8.89 L5.57 8.09 L6.28 7.42 L6.68 7.14 L7.33 6.82 L8.03 6.61 L8.76 6.51 L16.3 6.5 L17.03 6.56 L17.51 6.67 L18.2 6.92 L18.84 7.29 L19.41 7.75 L19.9 8.3 L22.7 12 L36.5 12 L37.47 12.11 L38.39 12.42 L39.22 12.92 L39.93 13.59 L40.36 14.18 L40.58 14.61 L40.89 15.53 L41 16.5 L41 23.75"/></g><g data-part="mark"><path class="liq" d="M36.5 32.6 C34 30.6 31 30 28 30.2 V42.2 C31 42 34 42.4 36.5 44.4 C39 42.4 42 42 45 42.2 V30.2 C42 30 39 30.6 36.5 32.6 V44"/></g>`,
  glyph: `<g data-part="front"><path class="b" d="M4.5 33.5V11A4.5 4.5 0 0 1 9 6.5h7.3a4.5 4.5 0 0 1 3.6 1.8l2.8 3.7h13.8A4.5 4.5 0 0 1 41 16.5V33.5a4.5 4.5 0 0 1-4.5 4.5h-27.5A4.5 4.5 0 0 1 4.5 33.5Z"/></g><path class="gap i" d="M36.5 32.6 C34 30.6 31 30 28 30.2 V42.2 C31 42 34 42.4 36.5 44.4 C39 42.4 42 42 45 42.2 V30.2 C42 30 39 30.6 36.5 32.6 V44"/><g data-part="mark"><path class="i" d="M36.5 32.6 C34 30.6 31 30 28 30.2 V42.2 C31 42 34 42.4 36.5 44.4 C39 42.4 42 42 45 42.2 V30.2 C42 30 39 30.6 36.5 32.6 V44"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="front"><path d="M4.5 33.5V11A4.5 4.5 0 0 1 9 6.5h7.3a4.5 4.5 0 0 1 3.6 1.8l2.8 3.7h13.8A4.5 4.5 0 0 1 41 16.5V33.5a4.5 4.5 0 0 1-4.5 4.5h-27.5A4.5 4.5 0 0 1 4.5 33.5Z" fill="#FFB431" stroke="#FFB431"/></g><path d="M36.5 32.6 C34 30.6 31 30 28 30.2 V42.2 C31 42 34 42.4 36.5 44.4 C39 42.4 42 42 45 42.2 V30.2 C42 30 39 30.6 36.5 32.6 V44" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 32.6 C34 30.6 31 30 28 30.2 V42.2 C31 42 34 42.4 36.5 44.4 C39 42.4 42 42 45 42.2 V30.2 C42 30 39 30.6 36.5 32.6 V44" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {front: null, mark: null},
  motion: [{verb: "slide", part: "front", by: [0, -2], hold: 60, material: "paper"}, {part: "mark", verb: "ring", pivot: [36.5, 36.5], amp: 8, cycles: 2, tone: "none", sfx: "rustle", delay: 150}],
};
