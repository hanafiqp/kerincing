// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "tablet-edit-simple",
  label: "Tablet edit simple",
  group: "Screens",
  story: "Tablet tilts, pencil scribbles",
  color: "#14B8A6",
  accent: "#FF8F4A",
  body: "glass",
  size: 0.8,
  simple: "tablet-edit",
  line: `<g data-part="base"><path class="s n" d="M22.72 38.56 L9.95 38.53 L9.46 38.45 L8.53 38.12 L7.7 37.6 L7 36.9 L6.48 36.07 L6.15 35.14 L6.04 34.16 L6.04 8.64 L6.15 7.66 L6.48 6.73 L6.71 6.3 L7.33 5.53 L8.1 4.91 L8.99 4.49 L9.46 4.35 L10.44 4.24 L32.05 4.27 L33.01 4.49 L33.47 4.68 L34.3 5.2 L35 5.9 L35.52 6.73 L35.85 7.66 L35.96 8.64 L35.96 23.36 L24.99 34.32 L23.81 35.82 L23.4 36.68 L23.15 37.58 Z"/><path d="M22.86 38.56 L10.44 38.56 L9.7 38.5 L8.76 38.23 L8.1 37.89 L7.7 37.6 L7 36.9 L6.48 36.07 L6.15 35.14 L6.04 34.16 L6.04 8.64 L6.15 7.66 L6.37 6.96 L6.71 6.3 L7.16 5.71 L7.7 5.2 L8.53 4.68 L9.46 4.35 L10.19 4.25 L31.81 4.25 L32.54 4.35 L33.01 4.49 L33.9 4.91 L34.67 5.53 L35.29 6.3 L35.71 7.19 L35.93 8.15 L35.96 23.26"/><path d="M18.36 31.52 H23.64"/></g><g data-part="mark"><path class="s ac" d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M10.44 4.24 H31.56 A4.4 4.4 0 0 1 35.96 8.64 V34.16 A4.4 4.4 0 0 1 31.56 38.56 H10.44 A4.4 4.4 0 0 1 6.04 34.16 V8.64 A4.4 4.4 0 0 1 10.44 4.24 Z"/><path class="ko i" d="M18.36 31.52 H23.64"/></g><path class="gap b" d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z"/><g data-part="mark"><path class="i" d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M10.44 4.24 H31.56 A4.4 4.4 0 0 1 35.96 8.64 V34.16 A4.4 4.4 0 0 1 31.56 38.56 H10.44 A4.4 4.4 0 0 1 6.04 34.16 V8.64 A4.4 4.4 0 0 1 10.44 4.24 Z" fill="#14B8A6" stroke="#14B8A6"/><path d="M18.36 31.52 H23.64" fill="none" stroke="#fff"/></g><path d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z" fill="none" stroke="#FF8F4A"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 5, cycles: 1, tone: "none", sfx: "click", part: "base"}, {verb: "ring", part: "mark", pivot: [42.5, 30.5], style: "rattle", amp: 10, cycles: 4, tone: "none", sfx: "write", delay: 150}],
};
