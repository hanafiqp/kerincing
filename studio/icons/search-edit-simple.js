// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "search-edit-simple",
  label: "Search edit simple",
  group: "Find & link",
  story: "Lens looks round, pencil scribbles",
  color: "#2F9BFF",
  body: "glass",
  size: 0.8,
  simple: "search-edit",
  line: `<g data-part="base"><path class="liq" d="M31.12 18.76 A12.76 12.76 0 0 1 18.36 31.52 A12.76 12.76 0 0 1 5.6 18.76 A12.76 12.76 0 0 1 18.36 6 A12.76 12.76 0 0 1 31.12 18.76 Z"/><path class="liq" d="M27.6 28 L29.34 29.74"/></g><g data-part="mark"><path class="liq" d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z"/></g>`,
  glyph: `<path class="gap b" d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z"/><g data-part="base"><path class="i o" d="M31.12 18.76 A12.76 12.76 0 0 1 18.36 31.52 A12.76 12.76 0 0 1 5.6 18.76 A12.76 12.76 0 0 1 18.36 6 A12.76 12.76 0 0 1 31.12 18.76 Z"/><path class="i o" d="M27.6 28 L36.84 37.24"/></g><g data-part="mark"><path class="i o" d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="base"><path d="M31.12 18.76 A12.76 12.76 0 0 1 18.36 31.52 A12.76 12.76 0 0 1 5.6 18.76 A12.76 12.76 0 0 1 18.36 6 A12.76 12.76 0 0 1 31.12 18.76 Z" fill="none" stroke="#2F9BFF" stroke-width="4.8"/><path d="M27.6 28 L36.84 37.24" fill="none" stroke="#2F9BFF" stroke-width="4.8"/></g><g data-part="mark"><path d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z" fill="none" stroke="#2F9BFF" stroke-width="4.8"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [-3, -2], hold: 50, material: "whoosh", part: "base"}, {verb: "ring", part: "mark", pivot: [43.9, 32.9], style: "rattle", amp: 10, cycles: 4, tone: "none", sfx: "write", delay: 150}],
};
