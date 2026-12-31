// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "folder-simple",
  label: "Folder simple",
  group: "Office & tech",
  story: "Slides out and back",
  color: "#F0A830",
  simple: "folder",
  line: `<path class="s" d="M6 36V13.5A4.5 4.5 0 0 1 10.5 9h7.3a4.5 4.5 0 0 1 3.6 1.8l2.8 3.7h13.3A4.5 4.5 0 0 1 42 19v17a4.5 4.5 0 0 1-4.5 4.5h-27A4.5 4.5 0 0 1 6 36Z"/><g data-part="front"><path d="M6 24h36"/></g>`,
  glyph: `<path class="b" d="M6 36V13.5A4.5 4.5 0 0 1 10.5 9h7.3a4.5 4.5 0 0 1 3.6 1.8l2.8 3.7h13.3A4.5 4.5 0 0 1 42 19v17a4.5 4.5 0 0 1-4.5 4.5h-27A4.5 4.5 0 0 1 6 36Z"/><g data-part="front"><path class="ko i" d="M6 24h36"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 36V13.5A4.5 4.5 0 0 1 10.5 9h7.3a4.5 4.5 0 0 1 3.6 1.8l2.8 3.7h13.3A4.5 4.5 0 0 1 42 19v17a4.5 4.5 0 0 1-4.5 4.5h-27A4.5 4.5 0 0 1 6 36Z" fill="#F0A830" stroke="#F0A830"/><g data-part="front"><path d="M6 24h36" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {front: null},
  motion: [{verb: "slide", part: "front", by: [0, 7], hold: 260, sfx: "rustle"}],
};
