// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "server-edit-simple",
  label: "Server edit simple",
  group: "Cloud actions",
  story: "Pops, then shakes",
  color: "#7A6BFF",
  accent: "#FF8F4A",
  body: "metal",
  size: 1.8,
  simple: "server-edit",
  line: `<path class="s n" d="M23.46 36.36 L8.68 36.36 L7.77 36.24 L6.92 35.89 L6.54 35.63 L5.89 34.98 L5.43 34.19 L5.19 33.3 L5.16 27.12 L5.28 26.21 L5.63 25.36 L6.19 24.63 L6.92 24.07 L7.77 23.72 L8.68 23.6 L33.32 23.6 L34.23 23.72 L35.08 24.07 L33.88 25.44 L25.51 33.79 L24.39 34.96 L23.92 35.64 Z"/><path class="s" d="M8.68 6.44 H33.32 A3.52 3.52 0 0 1 36.84 9.96 V15.68 A3.52 3.52 0 0 1 33.32 19.2 H8.68 A3.52 3.52 0 0 1 5.16 15.68 V9.96 A3.52 3.52 0 0 1 8.68 6.44 Z"/><g data-part="mark"><path class="s ac" d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z"/></g><g data-part="led1"><circle class="pt" cx="12.2" cy="12.82" r="2.4"/></g><path d="M23.36 36.36 L8.44 36.35 L7.96 36.29 L7.5 36.16 L7.06 35.97 L6.65 35.72 L6.11 35.24 L5.67 34.67 L5.45 34.24 L5.29 33.79 L5.17 33.08 L5.16 27.12 L5.19 26.64 L5.36 25.94 L5.55 25.5 L5.8 25.09 L6.11 24.72 L6.65 24.24 L7.28 23.89 L7.96 23.67 L8.68 23.6 L33.32 23.6 L33.8 23.63 L34.27 23.73 L34.94 23.99"/><circle class="pt" cx="12.2" cy="29.98" r="2.4"/>`,
  glyph: `<path class="b" d="M8.68 23.6 H33.32 A3.52 3.52 0 0 1 36.84 27.12 V32.84 A3.52 3.52 0 0 1 33.32 36.36 H8.68 A3.52 3.52 0 0 1 5.16 32.84 V27.12 A3.52 3.52 0 0 1 8.68 23.6 Z"/><path class="b" d="M8.68 6.44 H33.32 A3.52 3.52 0 0 1 36.84 9.96 V15.68 A3.52 3.52 0 0 1 33.32 19.2 H8.68 A3.52 3.52 0 0 1 5.16 15.68 V9.96 A3.52 3.52 0 0 1 8.68 6.44 Z"/><g data-part="led1"><circle class="ko pt" cx="12.2" cy="12.82" r="2.4"/></g><circle class="ko pt" cx="12.2" cy="29.98" r="2.4"/><path class="gap b" d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z"/><g data-part="mark"><path class="i" d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8.68 23.6 H33.32 A3.52 3.52 0 0 1 36.84 27.12 V32.84 A3.52 3.52 0 0 1 33.32 36.36 H8.68 A3.52 3.52 0 0 1 5.16 32.84 V27.12 A3.52 3.52 0 0 1 8.68 23.6 Z" fill="#7A6BFF" stroke="#7A6BFF"/><path d="M8.68 6.44 H33.32 A3.52 3.52 0 0 1 36.84 9.96 V15.68 A3.52 3.52 0 0 1 33.32 19.2 H8.68 A3.52 3.52 0 0 1 5.16 15.68 V9.96 A3.52 3.52 0 0 1 8.68 6.44 Z" fill="#7A6BFF" stroke="#7A6BFF"/><g data-part="led1"><circle cx="12.2" cy="12.82" r="2.4" fill="#fff"/></g><circle cx="12.2" cy="29.98" r="2.4" fill="#fff"/><path d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z" fill="none" stroke="#FF8F4A"/></g></g></svg>`,
  parts: {mark: null, led1: null},
  motion: [{verb: "pop", part: "led1", scale: 1.45, delay: 0, sfx: "none"}, {verb: "ring", part: "mark", pivot: [42.5, 30.5], style: "rattle", amp: 10, cycles: 4, tone: "none", sfx: "write", delay: 150}],
};
