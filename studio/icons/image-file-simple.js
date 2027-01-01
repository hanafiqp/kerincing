// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "image-file-simple",
  label: "Image file simple",
  group: "Files & documents",
  story: "Sun rises over the hills",
  color: "#20C997",
  accent: "#FFC93C",
  simple: "image-file",
  line: `<path class="s" d="M13 4.5 H28 L39.5 16 V38.5 A5 5 0 0 1 34.5 43.5 H13 A5 5 0 0 1 8 38.5 V9.5 A5 5 0 0 1 13 4.5 Z"/><path d="M8.5 37 L18 27 L24 33 L29 28 L39 38"/><g data-part="sun"><circle class="pt" cx="18" cy="16" r="3.2"/></g>`,
  glyph: `<path class="b" d="M13 4.5 H28 L39.5 16 V38.5 A5 5 0 0 1 34.5 43.5 H13 A5 5 0 0 1 8 38.5 V9.5 A5 5 0 0 1 13 4.5 Z"/><g data-part="sun"><circle class="ko pt" cx="18" cy="16" r="3.2"/></g><path class="ko i" d="M8.5 37 L18 27 L24 33 L29 28 L39 38"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M13 4.5 H28 L39.5 16 V38.5 A5 5 0 0 1 34.5 43.5 H13 A5 5 0 0 1 8 38.5 V9.5 A5 5 0 0 1 13 4.5 Z" fill="#20C997" stroke="#20C997"/><g data-part="sun"><circle cx="18" cy="16" r="3.2" fill="#fff"/></g><path d="M8.5 37 L18 27 L24 33 L29 28 L39 38" fill="none" stroke="#fff"/></g></svg>`,
  parts: {sun: null},
  motion: [{verb: "slide", part: "sun", by: [0, -5], hold: 520, material: "none", sfx: "sparkle"}],
};
