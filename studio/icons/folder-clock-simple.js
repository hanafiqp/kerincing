// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "folder-clock-simple",
  label: "Folder clock simple",
  group: "Folders",
  story: "Slides out and back, then ticks round",
  color: "#FFB431",
  accent: "#B98CFF",
  body: "paper",
  size: 1.2,
  simple: "folder-clock",
  line: `<g data-part="front"><path class="s n" d="M19.5 38 L8.53 37.98 L7.61 37.78 L6.35 37.14 L5.66 36.51 L5.1 35.75 L4.72 34.89 L4.5 33.5 L4.5 11 L4.6 10.06 L5.1 8.75 L5.66 7.99 L6.75 7.1 L7.61 6.72 L9 6.5 L16.76 6.52 L18.1 6.88 L19.27 7.62 L19.9 8.3 L22.7 12 L36.97 12.02 L37.89 12.22 L39.15 12.86 L39.84 13.49 L40.4 14.25 L40.78 15.11 L40.98 16.03 L41 20.5 L39.61 20.41 L38.34 20.07 L37.04 19.84 L35.73 19.72 L34.41 19.71 L33.1 19.82 L31.8 20.04 L30.52 20.37 L29.28 20.81 L28.08 21.35 L26.93 22 L25.84 22.74 L24.82 23.58 L23.88 24.5 L23.01 25.49 L22.24 26.56 L21.56 27.69 L20.98 28.87 L20.51 30.1 L20.14 31.37 L19.88 32.66 L19.73 33.97 L19.7 35.29 L19.78 36.6 Z"/><path d="M19.75 38 L9 38 L8.27 37.94 L7.33 37.68 L6.89 37.48 L6.28 37.08 L5.57 36.41 L5.28 36.03 L4.92 35.39 L4.61 34.47 L4.5 33.5 L4.51 10.76 L4.66 9.8 L5.02 8.89 L5.57 8.09 L6.09 7.57 L6.68 7.14 L7.11 6.92 L7.8 6.66 L8.51 6.53 L16.3 6.5 L17.03 6.56 L17.51 6.67 L18.2 6.92 L18.84 7.29 L19.41 7.75 L19.9 8.3 L22.7 12 L36.5 12 L37.23 12.06 L38.17 12.32 L39.03 12.78 L39.77 13.41 L40.36 14.18 L40.76 15.06 L40.94 15.77 L40.99 16.26 L41 20.75"/></g><g data-part="mark"><path class="s ac" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><g data-part="hands"><path d="M35 30.8 V35.4 L38 37.4"/></g></g>`,
  glyph: `<g data-part="front"><path class="b" d="M4.5 33.5V11A4.5 4.5 0 0 1 9 6.5h7.3a4.5 4.5 0 0 1 3.6 1.8l2.8 3.7h13.8A4.5 4.5 0 0 1 41 16.5V33.5a4.5 4.5 0 0 1-4.5 4.5h-27.5A4.5 4.5 0 0 1 4.5 33.5Z"/></g><path class="gap b" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><path class="gap i" d="M35 30.8 V35.4 L38 37.4"/><g data-part="mark"><path class="i" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><g data-part="hands"><path class="i" d="M35 30.8 V35.4 L38 37.4"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="front"><path d="M4.5 33.5V11A4.5 4.5 0 0 1 9 6.5h7.3a4.5 4.5 0 0 1 3.6 1.8l2.8 3.7h13.8A4.5 4.5 0 0 1 41 16.5V33.5a4.5 4.5 0 0 1-4.5 4.5h-27.5A4.5 4.5 0 0 1 4.5 33.5Z" fill="#FFB431" stroke="#FFB431"/></g><path d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M35 30.8 V35.4 L38 37.4" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z" fill="none" stroke="#B98CFF"/><g data-part="hands"><path d="M35 30.8 V35.4 L38 37.4" fill="none" stroke="#B98CFF"/></g></g></g></svg>`,
  parts: {front: null, mark: null, hands: "mark"},
  motion: [{verb: "slide", part: "front", by: [0, -2], hold: 60, material: "paper"}, {verb: "spin", part: "hands", pivot: [36.9, 36.3], style: "tick", step: 90, steps: 4, delay: 50}],
};
