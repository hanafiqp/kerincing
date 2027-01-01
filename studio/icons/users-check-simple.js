// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "users-check-simple",
  label: "Users check simple",
  group: "User roles",
  story: "The team nods, check lands",
  color: "#12B5CB",
  accent: "#2FC274",
  body: "creature",
  size: 0.9,
  simple: "users-check",
  line: `<g data-part="base"><path class="s" d="M22.5 14.36 A6.78 6.78 0 0 1 15.72 21.14 A6.78 6.78 0 0 1 8.94 14.36 A6.78 6.78 0 0 1 15.72 7.58 A6.78 6.78 0 0 1 22.5 14.36 Z"/><path d="M3.84 35.92 L3.88 34.93 L4.01 33.94 L4.21 32.97 L4.5 32.01 L4.87 31.09 L5.31 30.2 L5.82 29.35 L6.41 28.54 L7.06 27.79 L7.77 27.09 L8.54 26.46 L9.35 25.89 L10.22 25.39 L11.12 24.97 L12.29 24.55 L13.25 24.3 L14.23 24.13 L15.22 24.05 L16.22 24.05 L17.46 24.17 L18.43 24.35 L19.39 24.62 L20.32 24.97 L21.22 25.39 L22.09 25.89 L22.9 26.46 L23.67 27.09 L24.38 27.79 L25.03 28.54 L25.62 29.35 L26.13 30.2 L26.57 31.09 M32.44 24.92 L33.65 25.76 L34.22 26.23 L34.93 26.92 L35.87 28.05 L36.67 29.29"/><path d="M27.6 7.94 a6.78 6.78 0 0 1 0 12.85"/></g><g data-part="mark"><path class="liq" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M22.5 14.36 A6.78 6.78 0 0 1 15.72 21.14 A6.78 6.78 0 0 1 8.94 14.36 A6.78 6.78 0 0 1 15.72 7.58 A6.78 6.78 0 0 1 22.5 14.36 Z"/><path class="i" d="M3.84 35.92 a11.88 11.88 0 0 1 23.76 0"/><path class="i" d="M32.44 24.92 a11.88 11.88 0 0 1 5.72 11"/><path class="i" d="M27.6 7.94 a6.78 6.78 0 0 1 0 12.85"/></g><path class="gap i" d="M29.5 37 L34.5 42 L43.5 31.5"/><g data-part="mark"><path class="i" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M22.5 14.36 A6.78 6.78 0 0 1 15.72 21.14 A6.78 6.78 0 0 1 8.94 14.36 A6.78 6.78 0 0 1 15.72 7.58 A6.78 6.78 0 0 1 22.5 14.36 Z" fill="#12B5CB" stroke="#12B5CB"/><path d="M3.84 35.92 a11.88 11.88 0 0 1 23.76 0" fill="none" stroke="#12B5CB"/><path d="M32.44 24.92 a11.88 11.88 0 0 1 5.72 11" fill="none" stroke="#12B5CB"/><path d="M27.6 7.94 a6.78 6.78 0 0 1 0 12.85" fill="none" stroke="#12B5CB"/></g><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#2FC274"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 5, cycles: 1, tone: "none", sfx: "greet", part: "base"}, {verb: "pop", part: "mark", scale: 1.35, sfx: "success", delay: 150}],
};
