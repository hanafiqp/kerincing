// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "tag-edit-simple",
  label: "Tag edit simple",
  group: "Goals & flags",
  story: "Tag swings, pencil scribbles",
  color: "#FFB020",
  accent: "#5B7CFF",
  body: "paper",
  size: 0.5,
  simple: "tag-edit",
  line: `<g data-part="base"><path class="s n" d="M22.81 37.59 L21.83 37.59 L20.88 37.38 L20.01 36.96 L19.24 36.36 L6.48 23.6 L6.15 23.24 L5.62 22.41 L5.28 21.49 L5.16 20.52 L5.16 9.08 L5.28 8.17 L5.63 7.32 L6.19 6.59 L6.92 6.03 L7.77 5.68 L8.22 5.59 L20.12 5.56 L21.09 5.68 L21.56 5.82 L22.44 6.26 L23.2 6.88 L35.96 19.64 L36.56 20.41 L36.79 20.83 L37.11 21.75 L37.22 22.72 L35.4 23.93 L33.92 25.33 L31.67 27.71 L31.13 28.13 L30.23 29.14 L27.36 31.95 L26.88 32.5 L25 34.26 L23.82 35.78 L23.4 36.65 Z"/><path d="M23.05 37.56 L22.08 37.61 L21.12 37.45 L20.22 37.08 L19.42 36.53 L6.48 23.6 L6 23.04 L5.73 22.63 L5.35 21.73 L5.17 20.77 L5.16 9.08 L5.19 8.6 L5.36 7.9 L5.67 7.25 L6.11 6.68 L6.65 6.2 L7.28 5.85 L7.96 5.63 L8.44 5.57 L20.12 5.56 L21.09 5.68 L22.01 6.02 L22.64 6.4 L23.2 6.88 L36.13 19.82 L36.56 20.41 L36.98 21.28 L37.16 21.99 L37.22 22.72"/><circle class="pt" cx="13.96" cy="14.36" r="2.6"/></g><g data-part="mark"><path class="s ac" d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M5.16 9.08 A3.52 3.52 0 0 1 8.68 5.56 H20.12 A4.4 4.4 0 0 1 23.2 6.88 L35.96 19.64 A4.4 4.4 0 0 1 35.96 25.8 L25.4 36.36 A4.4 4.4 0 0 1 19.24 36.36 L6.48 23.6 A4.4 4.4 0 0 1 5.16 20.52 Z"/><circle class="ko pt" cx="13.96" cy="14.36" r="2.6"/></g><path class="gap b" d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z"/><g data-part="mark"><path class="i" d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M5.16 9.08 A3.52 3.52 0 0 1 8.68 5.56 H20.12 A4.4 4.4 0 0 1 23.2 6.88 L35.96 19.64 A4.4 4.4 0 0 1 35.96 25.8 L25.4 36.36 A4.4 4.4 0 0 1 19.24 36.36 L6.48 23.6 A4.4 4.4 0 0 1 5.16 20.52 Z" fill="#FFB020" stroke="#FFB020"/><circle cx="13.96" cy="14.36" r="2.6" fill="#fff"/></g><path d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 4.5], amp: 11, cycles: 1, tone: "none", sfx: "rustle", part: "base"}, {verb: "ring", part: "mark", pivot: [42.5, 30.5], style: "rattle", amp: 10, cycles: 4, tone: "none", sfx: "write", delay: 150}],
};
