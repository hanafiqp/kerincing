// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "folder-warning-simple",
  label: "Folder warning simple",
  group: "Folder types",
  story: "Slides out and back, then swings",
  color: "#FFB431",
  accent: "#FF5263",
  body: "paper",
  size: 1.2,
  simple: "folder-warning",
  line: `<g data-part="front"><path class="s n" d="M29 38 L8.53 37.98 L7.61 37.78 L6.75 37.4 L5.99 36.84 L5.36 36.15 L4.72 34.89 L4.5 33.5 L4.5 11 L4.72 9.61 L5.1 8.75 L5.66 7.99 L6.35 7.36 L7.61 6.72 L8.53 6.52 L16.3 6.5 L17.22 6.6 L18.52 7.08 L19.6 7.94 L22.7 12 L36.97 12.02 L37.89 12.22 L38.75 12.6 L39.51 13.16 L40.14 13.85 L40.78 15.11 L40.98 16.03 L41 23.5 L39.97 22.87 L38.86 22.34 L37.68 22 L36.47 21.85 L35.25 22 L34.07 22.35 L32.97 22.88 L32 23.69 L31.21 24.74 L30.56 25.82 L30.22 27.18 L30.1 28.6 L30.14 36.31 L30.01 37.34 Z"/><path d="M29.25 38 L8.76 37.99 L7.8 37.84 L6.89 37.48 L6.09 36.93 L5.42 36.22 L5.02 35.61 L4.74 34.94 L4.56 34.23 L4.51 33.74 L4.5 11 L4.56 10.27 L4.82 9.33 L5.14 8.68 L5.57 8.09 L6.09 7.57 L6.68 7.14 L7.56 6.74 L8.27 6.56 L9 6.5 L16.79 6.53 L17.51 6.67 L18.2 6.92 L18.84 7.29 L19.41 7.75 L19.9 8.3 L22.7 12 L36.5 12 L37.47 12.11 L38.39 12.42 L39.22 12.92 L39.93 13.59 L40.36 14.18 L40.58 14.61 L40.89 15.53 L41 16.5 L41 23.5"/></g><g data-part="mark"><path class="liq" d="M36.5 28.2 V37"/><circle class="pt ac" cx="36.5" cy="43.4" r="2.5"/></g>`,
  glyph: `<g data-part="front"><path class="b" d="M4.5 33.5V11A4.5 4.5 0 0 1 9 6.5h7.3a4.5 4.5 0 0 1 3.6 1.8l2.8 3.7h13.8A4.5 4.5 0 0 1 41 16.5V33.5a4.5 4.5 0 0 1-4.5 4.5h-27.5A4.5 4.5 0 0 1 4.5 33.5Z"/></g><path class="gap i" d="M36.5 28.2 V37"/><path class="gap b" d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z"/><g data-part="mark"><path class="i" d="M36.5 28.2 V37"/><circle class="pt" cx="36.5" cy="43.4" r="2.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="front"><path d="M4.5 33.5V11A4.5 4.5 0 0 1 9 6.5h7.3a4.5 4.5 0 0 1 3.6 1.8l2.8 3.7h13.8A4.5 4.5 0 0 1 41 16.5V33.5a4.5 4.5 0 0 1-4.5 4.5h-27.5A4.5 4.5 0 0 1 4.5 33.5Z" fill="#FFB431" stroke="#FFB431"/></g><path d="M36.5 28.2 V37" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28.2 V37" fill="none" stroke="#FF5263"/><circle cx="36.5" cy="43.4" r="2.5" fill="#FF5263"/></g></g></svg>`,
  parts: {front: null, mark: null},
  motion: [{verb: "slide", part: "front", by: [0, -2], hold: 60, material: "paper"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], amp: 15, cycles: 3, tone: "none", sfx: "alert", delay: 150}],
};
