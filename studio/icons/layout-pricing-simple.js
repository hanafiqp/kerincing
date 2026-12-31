// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "layout-pricing-simple",
  label: "Layout pricing simple",
  group: "Page layouts",
  story: "The middle plan stands out",
  color: "#2FC274",
  accent: "#FFB52E",
  body: "ui",
  size: 1,
  simple: "layout-pricing",
  line: `<g data-part="main"><path class="s" d="M21 5 H27 A4 4 0 0 1 31 9 V39 A4 4 0 0 1 27 43 H21 A4 4 0 0 1 17 39 V9 A4 4 0 0 1 21 5 Z"/></g><g data-part="frame"><path d="M9.5 11 H8.5 A4 4 0 0 0 4.5 15 V33 A4 4 0 0 0 8.5 37 H9.5"/><path d="M38.5 11 H39.5 A4 4 0 0 1 43.5 15 V33 A4 4 0 0 1 39.5 37 H38.5"/></g>`,
  glyph: `<g data-part="main"><path class="b" d="M21 5 H27 A4 4 0 0 1 31 9 V39 A4 4 0 0 1 27 43 H21 A4 4 0 0 1 17 39 V9 A4 4 0 0 1 21 5 Z"/></g><g data-part="frame"><path class="i" d="M9.5 11 H8.5 A4 4 0 0 0 4.5 15 V33 A4 4 0 0 0 8.5 37 H9.5"/><path class="i" d="M38.5 11 H39.5 A4 4 0 0 1 43.5 15 V33 A4 4 0 0 1 39.5 37 H38.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="main"><path d="M21 5 H27 A4 4 0 0 1 31 9 V39 A4 4 0 0 1 27 43 H21 A4 4 0 0 1 17 39 V9 A4 4 0 0 1 21 5 Z" fill="#2FC274" stroke="#2FC274"/></g><g data-part="frame"><path d="M9.5 11 H8.5 A4 4 0 0 0 4.5 15 V33 A4 4 0 0 0 8.5 37 H9.5" fill="none" stroke="#2FC274"/><path d="M38.5 11 H39.5 A4 4 0 0 1 43.5 15 V33 A4 4 0 0 1 39.5 37 H38.5" fill="none" stroke="#2FC274"/></g></g></svg>`,
  parts: {main: null, frame: null},
  motion: [{verb: "slide", part: "main", by: [0, -2], hold: 50, sfx: "count"}],
};
