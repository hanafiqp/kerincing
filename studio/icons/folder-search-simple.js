// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "folder-search-simple",
  label: "Folder search simple",
  group: "Folders",
  story: "Slides out and back",
  color: "#FFB431",
  accent: "#46C8FF",
  body: "paper",
  size: 1.2,
  simple: "folder-search",
  line: `<g data-part="front"><path class="s n" d="M21 38 L8.53 37.98 L7.61 37.78 L6.35 37.14 L5.66 36.51 L5.1 35.75 L4.72 34.89 L4.5 33.5 L4.5 11 L4.72 9.61 L5.1 8.75 L5.66 7.99 L6.75 7.1 L7.61 6.72 L8.53 6.52 L16.3 6.5 L17.22 6.6 L18.52 7.08 L19.6 7.94 L22.7 12 L36.5 12 L37.44 12.1 L38.75 12.6 L39.84 13.49 L40.4 14.25 L40.9 15.56 L41 16.5 L41 22.5 L39.84 22.08 L38.72 21.5 L36.32 20.56 L35.02 20.3 L33.7 20.16 L32.35 20.14 L29.65 20.56 L28.34 21 L27.07 21.57 L24.75 23.11 L23.73 24.07 L22.8 25.12 L22.05 26.3 L21.41 27.54 L20.9 28.82 L20.5 30.13 L20.22 31.46 L20.16 32.82 L20.22 34.17 L20.41 35.48 L20.71 36.75 Z"/><g data-part="mark"><g data-part="lens"><path class="s ac" d="M39.5 33 A6.5 6.5 0 0 1 33 39.5 A6.5 6.5 0 0 1 26.5 33 A6.5 6.5 0 0 1 33 26.5 A6.5 6.5 0 0 1 39.5 33 Z"/></g><path class="liq" d="M38 38 L43.5 43.5"/></g><path d="M21 38 L9 38 L8.27 37.94 L7.33 37.68 L6.89 37.48 L6.28 37.08 L5.57 36.41 L5.28 36.03 L4.92 35.39 L4.61 34.47 L4.5 33.5 L4.51 10.76 L4.66 9.8 L5.02 8.89 L5.57 8.09 L6.28 7.42 L6.68 7.14 L7.33 6.82 L8.03 6.61 L8.76 6.51 L16.3 6.5 L17.03 6.56 L17.51 6.67 L18.2 6.92 L18.84 7.29 L19.41 7.75 L19.9 8.3 L22.7 12 L36.5 12 L37.47 12.11 L38.39 12.42 L39.22 12.92 L39.93 13.59 L40.48 14.39 L40.84 15.3 L40.97 16.01 L41 16.5 L41 22.75"/></g>`,
  glyph: `<g data-part="front"><path class="b" d="M4.5 33.5V11A4.5 4.5 0 0 1 9 6.5h7.3a4.5 4.5 0 0 1 3.6 1.8l2.8 3.7h13.8A4.5 4.5 0 0 1 41 16.5V33.5a4.5 4.5 0 0 1-4.5 4.5h-27.5A4.5 4.5 0 0 1 4.5 33.5Z"/><path class="gap b" d="M39.5 33 A6.5 6.5 0 0 1 33 39.5 A6.5 6.5 0 0 1 26.5 33 A6.5 6.5 0 0 1 33 26.5 A6.5 6.5 0 0 1 39.5 33 Z"/><path class="gap i" d="M38 38 L43.5 43.5"/><g data-part="mark"><g data-part="lens"><path class="i" d="M39.5 33 A6.5 6.5 0 0 1 33 39.5 A6.5 6.5 0 0 1 26.5 33 A6.5 6.5 0 0 1 33 26.5 A6.5 6.5 0 0 1 39.5 33 Z"/></g><path class="i" d="M38 38 L43.5 43.5"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="front"><path d="M4.5 33.5V11A4.5 4.5 0 0 1 9 6.5h7.3a4.5 4.5 0 0 1 3.6 1.8l2.8 3.7h13.8A4.5 4.5 0 0 1 41 16.5V33.5a4.5 4.5 0 0 1-4.5 4.5h-27.5A4.5 4.5 0 0 1 4.5 33.5Z" fill="#FFB431" stroke="#FFB431"/><path d="M39.5 33 A6.5 6.5 0 0 1 33 39.5 A6.5 6.5 0 0 1 26.5 33 A6.5 6.5 0 0 1 33 26.5 A6.5 6.5 0 0 1 39.5 33 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M38 38 L43.5 43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><g data-part="lens"><path d="M39.5 33 A6.5 6.5 0 0 1 33 39.5 A6.5 6.5 0 0 1 26.5 33 A6.5 6.5 0 0 1 33 26.5 A6.5 6.5 0 0 1 39.5 33 Z" fill="none" stroke="#46C8FF"/></g><path d="M38 38 L43.5 43.5" fill="none" stroke="#46C8FF"/></g></g></g></svg>`,
  parts: {front: null, mark: "front", lens: "mark"},
  motion: [{verb: "slide", part: "front", by: [0, -2], hold: 60, material: "paper", sfx: "rustle"}, {verb: "slide", part: "mark", by: [-2.4, -2.4], hold: 160, sfx: "look", delay: 150}],
};
