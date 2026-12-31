// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "folder-tree-simple",
  label: "Folder tree simple",
  group: "Folders",
  story: "Slides out and back",
  color: "#FFB431",
  accent: "#4C8DFF",
  body: "paper",
  size: 1,
  simple: "folder-tree",
  line: `<g data-part="one"><path class="s" d="M20 18 V7 A2 2 0 0 1 22 5 H27.5 L30.5 8.5 H40 A2 2 0 0 1 42 10.5 V18 A2 2 0 0 1 40 20 H22 A2 2 0 0 1 20 18 Z"/></g><g data-part="two"><path class="s" d="M20 41 V30 A2 2 0 0 1 22 28 H27.5 L30.5 31.5 H40 A2 2 0 0 1 42 33.5 V41 A2 2 0 0 1 40 43 H22 A2 2 0 0 1 20 41 Z"/></g><g data-part="stem"><path d="M8 5 V30.5 A5 5 0 0 0 13 35.5 H20 M8 14 H20"/></g>`,
  glyph: `<g data-part="one"><path class="b" d="M20 18 V7 A2 2 0 0 1 22 5 H27.5 L30.5 8.5 H40 A2 2 0 0 1 42 10.5 V18 A2 2 0 0 1 40 20 H22 A2 2 0 0 1 20 18 Z"/></g><g data-part="two"><path class="b" d="M20 41 V30 A2 2 0 0 1 22 28 H27.5 L30.5 31.5 H40 A2 2 0 0 1 42 33.5 V41 A2 2 0 0 1 40 43 H22 A2 2 0 0 1 20 41 Z"/></g><g data-part="stem"><path class="i" d="M8 5 V30.5 A5 5 0 0 0 13 35.5 H20"/><path class="i" d="M8 14 H20"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="one"><path d="M20 18 V7 A2 2 0 0 1 22 5 H27.5 L30.5 8.5 H40 A2 2 0 0 1 42 10.5 V18 A2 2 0 0 1 40 20 H22 A2 2 0 0 1 20 18 Z" fill="#FFB431" stroke="#FFB431"/></g><g data-part="two"><path d="M20 41 V30 A2 2 0 0 1 22 28 H27.5 L30.5 31.5 H40 A2 2 0 0 1 42 33.5 V41 A2 2 0 0 1 40 43 H22 A2 2 0 0 1 20 41 Z" fill="#FFB431" stroke="#FFB431"/></g><g data-part="stem"><path d="M8 5 V30.5 A5 5 0 0 0 13 35.5 H20" fill="none" stroke="#FFB431"/><path d="M8 14 H20" fill="none" stroke="#FFB431"/></g></g></svg>`,
  parts: {one: null, two: null, stem: null},
  motion: [{verb: "slide", part: "one", by: [1.8, 0], hold: 30, sfx: "rustle"}, {verb: "slide", part: "two", by: [1.8, 0], hold: 30, delay: 160, sfx: "rustle"}],
};
