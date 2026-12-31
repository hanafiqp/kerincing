// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "layout-template-simple",
  label: "Layout template simple",
  group: "Layout",
  story: "Blocks fall into place",
  color: "#16B8C4",
  accent: "#FFB52E",
  body: "ui",
  size: 1,
  simple: "layout-template",
  line: `<g data-part="frame"><path class="s" d="M9 5 H39 A4 4 0 0 1 43 9 V12 A4 4 0 0 1 39 16 H9 A4 4 0 0 1 5 12 V9 A4 4 0 0 1 9 5 Z"/><path class="s" d="M9 23.5 H13 A4 4 0 0 1 17 27.5 V39 A4 4 0 0 1 13 43 H9 A4 4 0 0 1 5 39 V27.5 A4 4 0 0 1 9 23.5 Z"/></g><g data-part="main"><path class="s" d="M28.5 23.5 H39 A4 4 0 0 1 43 27.5 V39 A4 4 0 0 1 39 43 H28.5 A4 4 0 0 1 24.5 39 V27.5 A4 4 0 0 1 28.5 23.5 Z"/></g>`,
  glyph: `<g data-part="frame"><path class="b" d="M9 5 H39 A4 4 0 0 1 43 9 V12 A4 4 0 0 1 39 16 H9 A4 4 0 0 1 5 12 V9 A4 4 0 0 1 9 5 Z"/><path class="b" d="M9 23.5 H13 A4 4 0 0 1 17 27.5 V39 A4 4 0 0 1 13 43 H9 A4 4 0 0 1 5 39 V27.5 A4 4 0 0 1 9 23.5 Z"/></g><g data-part="main"><path class="b" d="M28.5 23.5 H39 A4 4 0 0 1 43 27.5 V39 A4 4 0 0 1 39 43 H28.5 A4 4 0 0 1 24.5 39 V27.5 A4 4 0 0 1 28.5 23.5 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="frame"><path d="M9 5 H39 A4 4 0 0 1 43 9 V12 A4 4 0 0 1 39 16 H9 A4 4 0 0 1 5 12 V9 A4 4 0 0 1 9 5 Z" fill="#16B8C4" stroke="#16B8C4"/><path d="M9 23.5 H13 A4 4 0 0 1 17 27.5 V39 A4 4 0 0 1 13 43 H9 A4 4 0 0 1 5 39 V27.5 A4 4 0 0 1 9 23.5 Z" fill="#16B8C4" stroke="#16B8C4"/></g><g data-part="main"><path d="M28.5 23.5 H39 A4 4 0 0 1 43 27.5 V39 A4 4 0 0 1 39 43 H28.5 A4 4 0 0 1 24.5 39 V27.5 A4 4 0 0 1 28.5 23.5 Z" fill="#16B8C4" stroke="#16B8C4"/></g></g></svg>`,
  parts: {frame: null, main: null},
  motion: [{verb: "slide", part: "main", by: [0, 2], hold: 50, sfx: "crunch"}],
};
