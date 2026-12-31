// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "users-star-simple",
  label: "Users star simple",
  group: "User roles",
  story: "The team nods, star twirls",
  color: "#12B5CB",
  accent: "#FFC83D",
  body: "creature",
  size: 0.9,
  simple: "users-star",
  line: `<g data-part="base"><path class="s" d="M22.5 14.36 A6.78 6.78 0 0 1 15.72 21.14 A6.78 6.78 0 0 1 8.94 14.36 A6.78 6.78 0 0 1 15.72 7.58 A6.78 6.78 0 0 1 22.5 14.36 Z"/><path d="M3.84 35.92 L3.86 35.17 L3.97 34.18 L4.15 33.21 L4.42 32.25 L4.67 31.55 L5.08 30.64 L5.56 29.77 L6.11 28.94 L6.57 28.35 L7.23 27.61 L7.96 26.93 L8.74 26.31 L9.57 25.76 L10.44 25.28 L11.12 24.97 L12.05 24.62 L13.01 24.35 L13.74 24.21 L14.73 24.08 L15.72 24.04 L16.47 24.06 L17.46 24.17 L18.43 24.35 L19.39 24.62 L20.32 24.97 L21.22 25.39 L21.87 25.76 L22.7 26.31 L23.48 26.93 L24.03 27.43 L24.71 28.16 L25.33 28.94"/><path d="M27.6 7.94 a6.78 6.78 0 0 1 0 12.85"/></g><g data-part="mark"><path class="s ac" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M22.5 14.36 A6.78 6.78 0 0 1 15.72 21.14 A6.78 6.78 0 0 1 8.94 14.36 A6.78 6.78 0 0 1 15.72 7.58 A6.78 6.78 0 0 1 22.5 14.36 Z"/><path class="i" d="M3.84 35.92 a11.88 11.88 0 0 1 23.76 0"/><path class="i" d="M32.44 24.92 a11.88 11.88 0 0 1 5.72 11"/><path class="i" d="M27.6 7.94 a6.78 6.78 0 0 1 0 12.85"/></g><path class="gap b" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/><g data-part="mark"><path class="i" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M22.5 14.36 A6.78 6.78 0 0 1 15.72 21.14 A6.78 6.78 0 0 1 8.94 14.36 A6.78 6.78 0 0 1 15.72 7.58 A6.78 6.78 0 0 1 22.5 14.36 Z" fill="#12B5CB" stroke="#12B5CB"/><path d="M3.84 35.92 a11.88 11.88 0 0 1 23.76 0" fill="none" stroke="#12B5CB"/><path d="M32.44 24.92 a11.88 11.88 0 0 1 5.72 11" fill="none" stroke="#12B5CB"/><path d="M27.6 7.94 a6.78 6.78 0 0 1 0 12.85" fill="none" stroke="#12B5CB"/></g><path d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 5, cycles: 1, tone: "none", sfx: "greet", part: "base"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 700, sfx: "sparkle", delay: 150}],
};
