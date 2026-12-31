// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "users-warning-simple",
  label: "Users warning simple",
  group: "User roles",
  story: "The team nods, warning wobbles",
  color: "#12B5CB",
  accent: "#FFC83D",
  body: "creature",
  size: 0.9,
  simple: "users-warning",
  line: `<g data-part="base"><path class="s" d="M22.5 14.36 A6.78 6.78 0 0 1 15.72 21.14 A6.78 6.78 0 0 1 8.94 14.36 A6.78 6.78 0 0 1 15.72 7.58 A6.78 6.78 0 0 1 22.5 14.36 Z"/><path d="M3.84 35.92 L3.88 34.93 L4.05 33.69 L4.35 32.49 L4.67 31.55 L5.08 30.64 L5.69 29.55 L6.41 28.54 L7.23 27.61 L8.15 26.77 L9.15 26.02 L10 25.51 L11.12 24.97 L12.29 24.55 L13.49 24.25 L14.48 24.11 L15.72 24.04 L16.96 24.11 L17.95 24.25 L19.15 24.55 L20.32 24.97 L21.22 25.39 L22.29 26.02 L23.1 26.61 L24.03 27.43 L24.87 28.35 L25.62 29.35 L26.25 30.42 L26.67 31.32 L27.09 32.49 L27.39 33.69 L27.53 34.68 L27.6 35.92"/><path d="M27.6 7.94 a6.78 6.78 0 0 1 0 12.85"/></g><g data-part="mark"><path class="liq" d="M36.5 28.2 V37"/><circle class="pt ac" cx="36.5" cy="43.4" r="2.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M22.5 14.36 A6.78 6.78 0 0 1 15.72 21.14 A6.78 6.78 0 0 1 8.94 14.36 A6.78 6.78 0 0 1 15.72 7.58 A6.78 6.78 0 0 1 22.5 14.36 Z"/><path class="i" d="M3.84 35.92 a11.88 11.88 0 0 1 23.76 0"/><path class="i" d="M32.44 24.92 a11.88 11.88 0 0 1 5.72 11"/><path class="i" d="M27.6 7.94 a6.78 6.78 0 0 1 0 12.85"/></g><path class="gap i" d="M36.5 28.2 V37"/><path class="gap b" d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z"/><g data-part="mark"><path class="i" d="M36.5 28.2 V37"/><circle class="pt" cx="36.5" cy="43.4" r="2.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M22.5 14.36 A6.78 6.78 0 0 1 15.72 21.14 A6.78 6.78 0 0 1 8.94 14.36 A6.78 6.78 0 0 1 15.72 7.58 A6.78 6.78 0 0 1 22.5 14.36 Z" fill="#12B5CB" stroke="#12B5CB"/><path d="M3.84 35.92 a11.88 11.88 0 0 1 23.76 0" fill="none" stroke="#12B5CB"/><path d="M32.44 24.92 a11.88 11.88 0 0 1 5.72 11" fill="none" stroke="#12B5CB"/><path d="M27.6 7.94 a6.78 6.78 0 0 1 0 12.85" fill="none" stroke="#12B5CB"/></g><path d="M36.5 28.2 V37" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28.2 V37" fill="none" stroke="#FFC83D"/><circle cx="36.5" cy="43.4" r="2.5" fill="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 5, cycles: 1, tone: "none", sfx: "greet", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], amp: 15, cycles: 3, tone: "none", sfx: "alert", delay: 150}],
};
