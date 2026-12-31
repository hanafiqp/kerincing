// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "suitcase-simple",
  label: "Suitcase simple",
  group: "Travel",
  story: "Slides out and back",
  color: "#FF8A3D",
  simple: "suitcase",
  line: `<g data-part="case"><path class="s" d="M11.5 15 H36.5 A6.5 6.5 0 0 1 43 21.5 V34.5 A6.5 6.5 0 0 1 36.5 41 H11.5 A6.5 6.5 0 0 1 5 34.5 V21.5 A6.5 6.5 0 0 1 11.5 15 Z"/><path d="M15 15v26 M33 15v26"/><g data-part="handle"><path d="M17 15v-3.5A4.5 4.5 0 0 1 21.5 7h5a4.5 4.5 0 0 1 4.5 4.5V15"/></g></g>`,
  glyph: `<g data-part="case"><path class="b" d="M11.5 15 H36.5 A6.5 6.5 0 0 1 43 21.5 V34.5 A6.5 6.5 0 0 1 36.5 41 H11.5 A6.5 6.5 0 0 1 5 34.5 V21.5 A6.5 6.5 0 0 1 11.5 15 Z"/><g data-part="handle"><path class="i" d="M17 15v-3.5A4.5 4.5 0 0 1 21.5 7h5a4.5 4.5 0 0 1 4.5 4.5V15"/></g><path class="ko i" d="M15 15v26"/><path class="ko i" d="M33 15v26"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="case"><path d="M11.5 15 H36.5 A6.5 6.5 0 0 1 43 21.5 V34.5 A6.5 6.5 0 0 1 36.5 41 H11.5 A6.5 6.5 0 0 1 5 34.5 V21.5 A6.5 6.5 0 0 1 11.5 15 Z" fill="#FF8A3D" stroke="#FF8A3D"/><g data-part="handle"><path d="M17 15v-3.5A4.5 4.5 0 0 1 21.5 7h5a4.5 4.5 0 0 1 4.5 4.5V15" fill="none" stroke="#FF8A3D"/></g><path d="M15 15v26" fill="none" stroke="#fff"/><path d="M33 15v26" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {case: null, handle: "case"},
  motion: [{verb: "slide", part: "handle", by: [0, -2.4], hold: 420, material: "switch"}, {verb: "slide", part: "case", by: [0, -2], hold: 120, material: "drawer", delay: 120}],
};
