// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "folder-chart-simple",
  label: "Folder chart simple",
  group: "Folder types",
  story: "Slides out and back",
  color: "#FFB431",
  accent: "#2FC274",
  body: "paper",
  size: 1.2,
  simple: "folder-chart",
  line: `<g data-part="front"><path class="s n" d="M23.5 38 L8.53 37.98 L7.61 37.78 L6.75 37.4 L5.99 36.84 L5.36 36.15 L4.72 34.89 L4.5 33.5 L4.52 10.53 L4.89 9.17 L5.66 7.99 L6.75 7.1 L7.61 6.72 L9 6.5 L16.76 6.52 L18.1 6.88 L19.27 7.62 L19.9 8.3 L22.7 12 L36.97 12.02 L37.89 12.22 L38.75 12.6 L39.51 13.16 L40.14 13.85 L40.78 15.11 L40.98 16.03 L41 24.5 L40.02 24.08 L39.05 23.54 L38 23.18 L36.9 23.11 L35.8 23.12 L34.72 23.32 L33.68 23.7 L32.73 24.26 L31.88 24.98 L29.29 28.13 L24.96 33.07 L24.41 33.94 L24.03 34.9 L23.72 35.9 L23.6 36.94 Z"/><path d="M23.5 38 L8.51 37.97 L7.56 37.76 L6.89 37.48 L6.47 37.22 L5.73 36.59 L5.28 36.03 L5.02 35.61 L4.66 34.7 L4.53 33.99 L4.5 33.5 L4.51 10.76 L4.66 9.8 L5.02 8.89 L5.57 8.09 L6.28 7.42 L6.68 7.14 L7.33 6.82 L8.03 6.61 L8.76 6.51 L16.3 6.5 L17.03 6.56 L17.51 6.67 L18.2 6.92 L18.84 7.29 L19.41 7.75 L19.9 8.3 L22.7 12 L36.5 12 L37.47 12.11 L38.39 12.42 L39.22 12.92 L39.93 13.59 L40.36 14.18 L40.58 14.61 L40.89 15.53 L41 16.5 L41 24.5"/></g><g data-part="mark"><path class="liq" d="M30 44 V37 M36.5 44 V29.4 M43 44 V33.6"/></g>`,
  glyph: `<g data-part="front"><path class="b" d="M4.5 33.5V11A4.5 4.5 0 0 1 9 6.5h7.3a4.5 4.5 0 0 1 3.6 1.8l2.8 3.7h13.8A4.5 4.5 0 0 1 41 16.5V33.5a4.5 4.5 0 0 1-4.5 4.5h-27.5A4.5 4.5 0 0 1 4.5 33.5Z"/></g><path class="gap b" d="M30 37 L36.5 29.4 L43 33.6 V44 H30 Z"/><path class="gap i" d="M30 44 V37"/><path class="gap i" d="M36.5 44 V29.4"/><path class="gap i" d="M43 44 V33.6"/><g data-part="mark"><path class="i" d="M30 44 V37"/><path class="i" d="M36.5 44 V29.4"/><path class="i" d="M43 44 V33.6"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="front"><path d="M4.5 33.5V11A4.5 4.5 0 0 1 9 6.5h7.3a4.5 4.5 0 0 1 3.6 1.8l2.8 3.7h13.8A4.5 4.5 0 0 1 41 16.5V33.5a4.5 4.5 0 0 1-4.5 4.5h-27.5A4.5 4.5 0 0 1 4.5 33.5Z" fill="#FFB431" stroke="#FFB431"/></g><path d="M30 37 L36.5 29.4 L43 33.6 V44 H30 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M30 44 V37" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M36.5 44 V29.4" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M43 44 V33.6" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M30 44 V37" fill="none" stroke="#2FC274"/><path d="M36.5 44 V29.4" fill="none" stroke="#2FC274"/><path d="M43 44 V33.6" fill="none" stroke="#2FC274"/></g></g></svg>`,
  parts: {front: null, mark: null},
  motion: [{verb: "slide", part: "front", by: [0, -2], hold: 60, material: "paper", sfx: "count"}],
};
