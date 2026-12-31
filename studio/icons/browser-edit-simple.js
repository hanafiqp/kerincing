// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "browser-edit-simple",
  label: "Browser edit simple",
  group: "World & web",
  story: "Window clicks, pencil scribbles",
  color: "#FF6FA5",
  body: "ui",
  size: 1.3,
  simple: "browser-edit",
  line: `<g data-part="window"><path class="s n" d="M22.5 38 L10 38 L9.01 37.92 L7.59 37.49 L6.72 37.02 L5.59 36.06 L4.72 34.86 L4.18 33.47 L4 32 L4 12 L4.08 11.01 L4.33 10.05 L4.72 9.14 L5.27 8.31 L6.31 7.27 L7.14 6.72 L8.05 6.33 L9.5 6.02 L34 6 L35.47 6.18 L36.86 6.72 L38.06 7.59 L39.02 8.72 L39.67 10.05 L39.98 11.5 L40 22 L38.73 22.53 L37.6 22.77 L36.52 23.2 L35.53 23.82 L31.92 27.36 L31.38 27.98 L30.8 28.46 L30.32 29.07 L28.71 30.56 L25.11 34.21 L24.38 35.01 L23.71 35.91 L23.31 36.9 Z"/><path d="M22.75 38 L10 38 L9.01 37.92 L8.29 37.75 L7.59 37.49 L6.93 37.15 L6.51 36.88 L5.94 36.41 L5.59 36.06 L5.12 35.49 L4.72 34.86 L4.41 34.18 L4.18 33.47 L4.08 32.99 L4.01 32.25 L4.01 11.75 L4.08 11.01 L4.18 10.53 L4.33 10.05 L4.61 9.36 L4.85 8.93 L5.27 8.31 L5.94 7.59 L6.72 6.98 L7.59 6.51 L8.53 6.18 L9.01 6.08 L9.75 6.01 L34 6 L34.5 6.02 L35.23 6.13 L35.95 6.33 L36.41 6.51 L36.86 6.72 L37.49 7.12 L38.06 7.59 L38.58 8.12 L39.02 8.72 L39.39 9.36 L39.67 10.05 L39.87 10.77 L39.98 11.5 L40 12 L40 22.25"/><path d="M4 15.5 H40"/><circle class="pt" cx="10.5" cy="10.9" r="1.9"/></g><g data-part="mark"><path class="s ac" d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z"/></g>`,
  glyph: `<g data-part="window"><path class="b" d="M10 6 H34 A6 6 0 0 1 40 12 V32 A6 6 0 0 1 34 38 H10 A6 6 0 0 1 4 32 V12 A6 6 0 0 1 10 6 Z"/><path class="ko i" d="M4 15.5 H40"/><circle class="ko pt" cx="10.5" cy="10.9" r="1.9"/></g><path class="gap b" d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z"/><g data-part="mark"><path class="i" d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="window"><path d="M10 6 H34 A6 6 0 0 1 40 12 V32 A6 6 0 0 1 34 38 H10 A6 6 0 0 1 4 32 V12 A6 6 0 0 1 10 6 Z" fill="#FF6FA5" stroke="#FF6FA5"/><path d="M4 15.5 H40" fill="none" stroke="#fff"/><circle cx="10.5" cy="10.9" r="1.9" fill="#fff"/></g><path d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z" fill="none" stroke="#FF6FA5"/></g></g></svg>`,
  parts: {window: null, mark: null},
  motion: [{verb: "press", part: "window", depth: 1.6, sfx: "click"}, {verb: "ring", part: "mark", pivot: [31.9, 23.5], style: "rattle", amp: 10, cycles: 4, tone: "none", sfx: "write", delay: 150}],
};
