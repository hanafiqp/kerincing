// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "pill-simple",
  label: "Pill simple",
  group: "Health",
  story: "Capsule pulls apart with a pop",
  color: "#FF6B6B",
  accent: "#FFD166",
  simple: "pill",
  line: `<g data-part="left"><path class="s" d="M17.28 17.28 L8.3 26.26 C4.59 29.98 4.59 35.99 8.3 39.7 C12.01 43.41 18.02 43.41 21.74 39.7 L30.72 30.72 Z"/></g><g data-part="right"><path class="s" d="M17.28 17.28 L26.26 8.3 C29.98 4.59 35.99 4.59 39.7 8.3 C43.41 12.01 43.41 18.02 39.7 21.74 L30.72 30.72 Z"/></g>`,
  glyph: `<g data-part="left"><path class="b" d="M17.28 17.28 L8.3 26.26 C4.59 29.98 4.59 35.99 8.3 39.7 C12.01 43.41 18.02 43.41 21.74 39.7 L30.72 30.72 Z"/></g><g data-part="right"><path class="gap b" d="M17.28 17.28 L26.26 8.3 C29.98 4.59 35.99 4.59 39.7 8.3 C43.41 12.01 43.41 18.02 39.7 21.74 L30.72 30.72 Z"/><path class="b" d="M17.28 17.28 L26.26 8.3 C29.98 4.59 35.99 4.59 39.7 8.3 C43.41 12.01 43.41 18.02 39.7 21.74 L30.72 30.72 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="left"><path d="M17.28 17.28 L8.3 26.26 C4.59 29.98 4.59 35.99 8.3 39.7 C12.01 43.41 18.02 43.41 21.74 39.7 L30.72 30.72 Z" fill="#FF6B6B" stroke="#FF6B6B"/></g><g data-part="right"><path d="M17.28 17.28 L26.26 8.3 C29.98 4.59 35.99 4.59 39.7 8.3 C43.41 12.01 43.41 18.02 39.7 21.74 L30.72 30.72 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M17.28 17.28 L26.26 8.3 C29.98 4.59 35.99 4.59 39.7 8.3 C43.41 12.01 43.41 18.02 39.7 21.74 L30.72 30.72 Z" fill="#FF6B6B" stroke="#FF6B6B"/></g></g></svg>`,
  parts: {left: null, right: null},
  motion: [{verb: "slide", part: "left", by: [-2.2, 2.2], hold: 420, material: "none"}, {verb: "slide", part: "right", by: [2.2, -2.2], hold: 420, material: "none", sfx: "pop"}],
};
