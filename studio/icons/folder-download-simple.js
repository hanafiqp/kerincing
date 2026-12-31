// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "folder-download-simple",
  label: "Folder download simple",
  group: "Folders",
  story: "Slides out and back",
  color: "#FFB431",
  accent: "#2FC274",
  body: "paper",
  size: 1.2,
  simple: "folder-download",
  line: `<g data-part="front"><path class="s" d="M6 36V13.5A4.5 4.5 0 0 1 10.5 9h7.3a4.5 4.5 0 0 1 3.6 1.8l2.8 3.7h13.3A4.5 4.5 0 0 1 42 19v17a4.5 4.5 0 0 1-4.5 4.5h-27A4.5 4.5 0 0 1 6 36Z"/><g data-part="mark"><path class="liq" d="M24 20.5 V33.5 M18 27.5 L24 33.5 L30 27.5"/></g></g>`,
  glyph: `<g data-part="front"><path class="b" d="M6 36V13.5A4.5 4.5 0 0 1 10.5 9h7.3a4.5 4.5 0 0 1 3.6 1.8l2.8 3.7h13.3A4.5 4.5 0 0 1 42 19v17a4.5 4.5 0 0 1-4.5 4.5h-27A4.5 4.5 0 0 1 6 36Z"/><g data-part="mark"><path class="ko i" d="M24 20.5 V33.5"/><path class="ko i" d="M18 27.5 L24 33.5 L30 27.5"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="front"><path d="M6 36V13.5A4.5 4.5 0 0 1 10.5 9h7.3a4.5 4.5 0 0 1 3.6 1.8l2.8 3.7h13.3A4.5 4.5 0 0 1 42 19v17a4.5 4.5 0 0 1-4.5 4.5h-27A4.5 4.5 0 0 1 6 36Z" fill="#FFB431" stroke="#FFB431"/><g data-part="mark"><path d="M24 20.5 V33.5" fill="none" stroke="#fff"/><path d="M18 27.5 L24 33.5 L30 27.5" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {front: null, mark: "front"},
  motion: [{verb: "slide", part: "front", by: [0, -2], hold: 60, material: "paper", sfx: "rustle"}, {part: "mark", delay: 150, verb: "slide", by: [0, 2], hold: 80, sfx: "drop"}],
};
