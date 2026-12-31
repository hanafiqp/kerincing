// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "save-edit-simple",
  label: "Save edit simple",
  group: "Lists & layers",
  story: "Shutter clicks, pencil scribbles",
  color: "#E64980",
  accent: "#FF8F4A",
  body: "plastic",
  size: 0.6,
  simple: "save-edit",
  line: `<path class="s n" d="M22.99 37.24 L9.07 37.21 L8.11 36.99 L7.22 36.57 L6.45 35.95 L5.83 35.18 L5.6 34.75 L5.27 33.82 L5.16 32.84 L5.16 9.96 L5.27 8.98 L5.41 8.51 L5.83 7.62 L6.45 6.85 L7.22 6.23 L8.11 5.81 L9.07 5.59 L27.16 5.56 L36.84 15.24 L36.84 22.57 L35.93 23.5 L35.12 24.15 L28.87 30.52 L27.39 31.88 L24.51 34.77 L23.93 35.53 L23.5 36.35 Z"/><g data-part="mark"><path class="s ac" d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z"/></g><path d="M22.99 37.24 L9.07 37.21 L8.11 36.99 L7.22 36.57 L6.82 36.28 L6.28 35.77 L5.71 34.97 L5.41 34.29 L5.27 33.82 L5.16 32.84 L5.16 9.96 L5.22 9.22 L5.49 8.28 L5.83 7.62 L6.45 6.85 L7.01 6.37 L7.65 6 L8.58 5.67 L9.31 5.57 L27.16 5.56 L36.84 15.24 L36.84 22.92 M13.08 37.24 L13.08 25.8 L28.92 25.8 L28.92 30.28"/><g data-part="shutter"><path d="M13.96 5.56 V14.36 H24.52 V5.56"/></g>`,
  glyph: `<path class="b" d="M9.56 5.56 H27.16 L36.84 15.24 V32.84 A4.4 4.4 0 0 1 32.44 37.24 H9.56 A4.4 4.4 0 0 1 5.16 32.84 V9.96 A4.4 4.4 0 0 1 9.56 5.56 Z"/><path class="gap b" d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z"/><g data-part="shutter"><path class="ko i" d="M13.96 5.56 V14.36 H24.52 V5.56"/></g><g data-part="mark"><path class="i" d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z"/></g><path class="ko i" d="M13.08 37.24 V25.8 H28.92 V37.24"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9.56 5.56 H27.16 L36.84 15.24 V32.84 A4.4 4.4 0 0 1 32.44 37.24 H9.56 A4.4 4.4 0 0 1 5.16 32.84 V9.96 A4.4 4.4 0 0 1 9.56 5.56 Z" fill="#E64980" stroke="#E64980"/><path d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="shutter"><path d="M13.96 5.56 V14.36 H24.52 V5.56" fill="none" stroke="#fff"/></g><g data-part="mark"><path d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z" fill="none" stroke="#FF8F4A"/></g><path d="M13.08 37.24 V25.8 H28.92 V37.24" fill="none" stroke="#fff"/></g></svg>`,
  parts: {mark: null, shutter: null},
  motion: [{verb: "slide", by: [-3, 0], hold: 50, material: "switch", part: "shutter"}, {verb: "ring", part: "mark", pivot: [42.5, 30.5], style: "rattle", amp: 10, cycles: 4, tone: "none", sfx: "write", delay: 150}],
};
