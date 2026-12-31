// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "layout-masonry-simple",
  label: "Masonry layout simple",
  group: "Layout",
  story: "Bricks of all heights drop into place",
  color: "#F062B0",
  accent: "#8E7BFF",
  body: "ui",
  size: 1.3,
  simple: "layout-masonry",
  line: `<g data-part="a1"><path class="s" d="M9 5 H16 A4 4 0 0 1 20 9 V22 A4 4 0 0 1 16 26 H9 A4 4 0 0 1 5 22 V9 A4 4 0 0 1 9 5 Z"/></g><g data-part="b2"><path class="s" d="M32 22 H39 A4 4 0 0 1 43 26 V39 A4 4 0 0 1 39 43 H32 A4 4 0 0 1 28 39 V26 A4 4 0 0 1 32 22 Z"/></g><g data-part="b1"><path class="s" d="M32 5 H39 A4 4 0 0 1 43 9 V10.5 A4 4 0 0 1 39 14.5 H32 A4 4 0 0 1 28 10.5 V9 A4 4 0 0 1 32 5 Z"/></g><g data-part="a2"><path class="s" d="M9 33.5 H16 A4 4 0 0 1 20 37.5 V39 A4 4 0 0 1 16 43 H9 A4 4 0 0 1 5 39 V37.5 A4 4 0 0 1 9 33.5 Z"/></g>`,
  glyph: `<g data-part="a1"><path class="b" d="M9 5 H16 A4 4 0 0 1 20 9 V22 A4 4 0 0 1 16 26 H9 A4 4 0 0 1 5 22 V9 A4 4 0 0 1 9 5 Z"/></g><g data-part="b2"><path class="b" d="M32 22 H39 A4 4 0 0 1 43 26 V39 A4 4 0 0 1 39 43 H32 A4 4 0 0 1 28 39 V26 A4 4 0 0 1 32 22 Z"/></g><g data-part="b1"><path class="b" d="M32 5 H39 A4 4 0 0 1 43 9 V10.5 A4 4 0 0 1 39 14.5 H32 A4 4 0 0 1 28 10.5 V9 A4 4 0 0 1 32 5 Z"/></g><g data-part="a2"><path class="b" d="M9 33.5 H16 A4 4 0 0 1 20 37.5 V39 A4 4 0 0 1 16 43 H9 A4 4 0 0 1 5 39 V37.5 A4 4 0 0 1 9 33.5 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="a1"><path d="M9 5 H16 A4 4 0 0 1 20 9 V22 A4 4 0 0 1 16 26 H9 A4 4 0 0 1 5 22 V9 A4 4 0 0 1 9 5 Z" fill="#F062B0" stroke="#F062B0"/></g><g data-part="b2"><path d="M32 22 H39 A4 4 0 0 1 43 26 V39 A4 4 0 0 1 39 43 H32 A4 4 0 0 1 28 39 V26 A4 4 0 0 1 32 22 Z" fill="#F062B0" stroke="#F062B0"/></g><g data-part="b1"><path d="M32 5 H39 A4 4 0 0 1 43 9 V10.5 A4 4 0 0 1 39 14.5 H32 A4 4 0 0 1 28 10.5 V9 A4 4 0 0 1 32 5 Z" fill="#F062B0" stroke="#F062B0"/></g><g data-part="a2"><path d="M9 33.5 H16 A4 4 0 0 1 20 37.5 V39 A4 4 0 0 1 16 43 H9 A4 4 0 0 1 5 39 V37.5 A4 4 0 0 1 9 33.5 Z" fill="#F062B0" stroke="#F062B0"/></g></g></svg>`,
  parts: {a1: null, b2: null, b1: null, a2: null},
  motion: [{verb: "slide", part: "a2", by: [0, -3.5], hold: 0, material: "drawer", sfx: "dots"}, {verb: "slide", part: "b2", by: [0, -3.5], hold: 0, material: "none", delay: 70}, {verb: "slide", part: "a1", by: [0, -3.5], hold: 0, material: "drawer", delay: 210, sfx: "none"}, {verb: "slide", part: "b1", by: [0, -3.5], hold: 0, material: "none", delay: 280}],
};
