// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "table-column-add-simple",
  label: "Add column simple",
  group: "Databases",
  story: "New column slides in, plus pops",
  color: "#3B82F6",
  accent: "#FFC93C",
  body: "ui",
  size: 1,
  simple: "table-column-add",
  line: `<g data-part="table"><path class="s n" d="M23.5 39.5 L9.01 39.48 L7.59 39.12 L6.72 38.66 L5.63 37.67 L5.09 36.86 L4.6 35.48 L4.5 34.5 L4.5 10.5 L4.6 9.52 L5.09 8.14 L5.96 6.96 L6.72 6.34 L8.05 5.72 L9.01 5.52 L35.99 5.52 L37.41 5.88 L38.28 6.34 L39.04 6.96 L39.66 7.72 L40.12 8.59 L40.48 10.01 L40.5 24.5 L38.5 23.45 L37.4 23.23 L36.27 23.2 L35.14 23.27 L34.07 23.63 L33.07 24.17 L32.17 24.88 L31.42 25.74 L30.78 26.64 L30.36 27.73 L30.16 28.9 L30.17 30.1 L29.04 30.14 L27.88 30.33 L26.79 30.73 L25.79 31.31 L24.92 32.06 L24.21 32.94 L23.65 33.94 L23.28 35.01 L23.22 37.26 L23.43 38.37 Z"/><path d="M23.75 39.5 L9.5 39.5 L8.77 39.45 L8.29 39.35 L7.59 39.12 L6.72 38.66 L6.14 38.2 L5.8 37.86 L5.34 37.28 L5.09 36.86 L4.88 36.41 L4.65 35.71 L4.52 34.99 L4.5 34.5 L4.51 10.25 L4.65 9.29 L4.98 8.36 L5.48 7.52 L6.14 6.8 L6.93 6.21 L7.82 5.79 L8.77 5.55 L9.5 5.5 L35.5 5.5 L35.99 5.52 L36.71 5.65 L37.18 5.79 L37.86 6.09 L38.28 6.34 L38.86 6.8 L39.2 7.14 L39.66 7.72 L40.12 8.59 L40.35 9.29 L40.45 9.77 L40.5 10.5 L40.5 24.5"/><path d="M16.5 5.5 V39.5"/></g><g data-part="fresh"><path d="M28.5 5.5 L28.5 30"/></g><g data-part="badge"><path d="M36.5 29.5 V43.5 M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="table"><path class="b" d="M9.5 5.5 H35.5 A5 5 0 0 1 40.5 10.5 V34.5 A5 5 0 0 1 35.5 39.5 H9.5 A5 5 0 0 1 4.5 34.5 V10.5 A5 5 0 0 1 9.5 5.5 Z"/><path class="ko i" d="M16.5 5.5 V39.5"/></g><g data-part="fresh"><path class="ko i" d="M28.5 5.5 V39.5"/></g><path class="gap i" d="M36.5 29.5 V43.5"/><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="badge"><path class="i" d="M36.5 29.5 V43.5"/><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="table"><path d="M9.5 5.5 H35.5 A5 5 0 0 1 40.5 10.5 V34.5 A5 5 0 0 1 35.5 39.5 H9.5 A5 5 0 0 1 4.5 34.5 V10.5 A5 5 0 0 1 9.5 5.5 Z" fill="#3B82F6" stroke="#3B82F6"/><path d="M16.5 5.5 V39.5" fill="none" stroke="#fff"/></g><g data-part="fresh"><path d="M28.5 5.5 V39.5" fill="none" stroke="#fff"/></g><path d="M36.5 29.5 V43.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="badge"><path d="M36.5 29.5 V43.5" fill="none" stroke="#3B82F6"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#3B82F6"/></g></g></svg>`,
  parts: {table: null, fresh: null, badge: null},
  motion: [{verb: "slide", part: "fresh", by: [4, 0], hold: 60, material: "drawer"}, {verb: "pop", sfx: "add", part: "badge", scale: 1.28, delay: 460, tone: "none"}],
};
