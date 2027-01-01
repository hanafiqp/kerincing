// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "users-clock-simple",
  label: "Users clock simple",
  group: "User roles",
  story: "The team nods, hands tick",
  color: "#12B5CB",
  accent: "#B98CFF",
  body: "creature",
  size: 0.9,
  simple: "users-clock",
  line: `<g data-part="base"><path class="s" d="M22.5 14.36 A6.78 6.78 0 0 1 15.72 21.14 A6.78 6.78 0 0 1 8.94 14.36 A6.78 6.78 0 0 1 15.72 7.58 A6.78 6.78 0 0 1 22.5 14.36 Z"/><path d="M3.84 35.92 L3.93 34.43 L4.1 33.45 L4.28 32.73 L4.59 31.78 L4.87 31.09 L5.56 29.77 L5.96 29.14 L6.57 28.35 L7.59 27.26 L8.74 26.31 L10 25.51 L10.89 25.07 L11.58 24.79 L13.01 24.35 L14.48 24.11 L15.22 24.05 L16.22 24.05 L17.21 24.13 L17.95 24.25 L19.39 24.62 L20.78 25.17 L21.66 25.63 L22.29 26.02"/><path d="M27.6 7.94 a6.78 6.78 0 0 1 0 12.85"/></g><g data-part="mark"><path class="s ac" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><g data-part="hands"><path d="M35 30.8 V35.4 L38 37.4"/></g></g>`,
  glyph: `<g data-part="base"><path class="b" d="M22.5 14.36 A6.78 6.78 0 0 1 15.72 21.14 A6.78 6.78 0 0 1 8.94 14.36 A6.78 6.78 0 0 1 15.72 7.58 A6.78 6.78 0 0 1 22.5 14.36 Z"/><path class="i" d="M3.84 35.92 a11.88 11.88 0 0 1 23.76 0"/><path class="i" d="M32.44 24.92 a11.88 11.88 0 0 1 5.72 11"/><path class="i" d="M27.6 7.94 a6.78 6.78 0 0 1 0 12.85"/></g><path class="gap b" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><path class="gap i" d="M35 30.8 V35.4 L38 37.4"/><g data-part="mark"><path class="i" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><g data-part="hands"><path class="i" d="M35 30.8 V35.4 L38 37.4"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M22.5 14.36 A6.78 6.78 0 0 1 15.72 21.14 A6.78 6.78 0 0 1 8.94 14.36 A6.78 6.78 0 0 1 15.72 7.58 A6.78 6.78 0 0 1 22.5 14.36 Z" fill="#12B5CB" stroke="#12B5CB"/><path d="M3.84 35.92 a11.88 11.88 0 0 1 23.76 0" fill="none" stroke="#12B5CB"/><path d="M32.44 24.92 a11.88 11.88 0 0 1 5.72 11" fill="none" stroke="#12B5CB"/><path d="M27.6 7.94 a6.78 6.78 0 0 1 0 12.85" fill="none" stroke="#12B5CB"/></g><path d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M35 30.8 V35.4 L38 37.4" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z" fill="none" stroke="#B98CFF"/><g data-part="hands"><path d="M35 30.8 V35.4 L38 37.4" fill="none" stroke="#B98CFF"/></g></g></g></svg>`,
  parts: {base: null, mark: null, hands: "mark"},
  motion: [{verb: "ring", pivot: [24, 42], amp: 5, cycles: 1, tone: "none", sfx: "greet", part: "base"}, {verb: "spin", part: "hands", pivot: [36.5, 36.5], style: "tick", step: 90, steps: 4, delay: 50}],
};
