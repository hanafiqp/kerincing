// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "megaphone-star-simple",
  label: "Megaphone star simple",
  group: "Tool actions",
  story: "Crowd listens, star twirls",
  color: "#FF5A5F",
  accent: "#FFC83D",
  body: "plastic",
  size: 0.7,
  simple: "megaphone-star",
  line: `<g data-part="base"><path class="s n" d="M23.64 30.02 L14.84 25.36 L8.19 25.34 L7.24 25.16 L5.9 24.57 L4.78 23.64 L4.19 22.86 L3.76 21.99 L3.49 21.05 L3.4 20.08 L3.6 18.64 L3.95 17.73 L4.78 16.52 L5.5 15.87 L6.33 15.35 L7.24 15 L8.19 14.82 L14.84 14.8 L29.8 6.88 L29.8 27.3 L29.72 27.89 L27.03 28.29 L26.19 28.55 L25.66 28.77 L24.99 29.25 L24.68 29.37 L24.04 29.92 Z"/><path d="M23.64 30.02 L14.84 25.36 L8.68 25.36 L7.94 25.31 L7.21 25.15 L6.52 24.9 L5.86 24.55 L5.27 24.11 L4.73 23.59 L4.42 23.2 L4.03 22.58 L3.72 21.9 L3.52 21.19 L3.44 20.7 L3.4 19.96 L3.47 19.22 L3.64 18.5 L3.92 17.81 L4.28 17.16 L4.57 16.76 L5.08 16.22 L5.66 15.75 L6.29 15.37 L6.75 15.17 L7.7 14.89 L8.43 14.81 L14.84 14.8 L29.8 6.88 L29.8 27.55"/><path d="M9.56 25.36 L12.02 36.8 H19.68 L17.48 26.68"/><path d="M35.96 15.24 L36.55 16.05 L37.02 16.88 L37.38 17.72 L37.63 18.58 L37.77 19.43 L37.79 20.51 L37.68 21.37 L37.46 22.22"/></g><g data-part="mark"><path class="s ac" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M8.68 14.8 H14.84 L29.8 6.88 V33.28 L14.84 25.36 H8.68 A5.28 5.28 0 0 1 8.68 14.8 Z"/><path class="i" d="M9.56 25.36 L12.02 36.8 H19.68 L17.48 26.68"/><path class="i" d="M35.96 15.24 C38.42 18.32 38.42 21.84 35.96 24.92"/></g><path class="gap b" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/><g data-part="mark"><path class="i" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M8.68 14.8 H14.84 L29.8 6.88 V33.28 L14.84 25.36 H8.68 A5.28 5.28 0 0 1 8.68 14.8 Z" fill="#FF5A5F" stroke="#FF5A5F"/><path d="M9.56 25.36 L12.02 36.8 H19.68 L17.48 26.68" fill="none" stroke="#FF5A5F"/><path d="M35.96 15.24 C38.42 18.32 38.42 21.84 35.96 24.92" fill="none" stroke="#FF5A5F"/></g><path d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 6, cycles: 1, tone: "none", sfx: "brass", part: "base"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 700, sfx: "sparkle", delay: 150}],
};
