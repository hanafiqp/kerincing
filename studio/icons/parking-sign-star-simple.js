// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "parking-sign-star-simple",
  label: "Parking sign star simple",
  group: "Building actions",
  story: "Sign sways, star twirls",
  color: "#4A90FF",
  accent: "#FFC83D",
  body: "metal",
  size: 1.2,
  simple: "parking-sign-star",
  line: `<g data-part="base"><path class="s n" d="M23.75 29.76 L11.27 29.73 L10.31 29.51 L9.42 29.09 L9.02 28.8 L8.32 28.1 L7.8 27.27 L7.47 26.34 L7.36 25.36 L7.39 8.15 L7.61 7.19 L8.03 6.3 L8.32 5.9 L9.02 5.2 L9.85 4.68 L10.31 4.49 L10.78 4.35 L11.76 4.24 L30.73 4.27 L31.69 4.49 L32.58 4.91 L33.35 5.53 L33.97 6.3 L34.39 7.19 L34.61 8.15 L34.64 8.64 L34.64 22.41 L32.7 23.45 L32.27 23.79 L31.52 24.62 L30.91 25.57 L29.77 27.85 L27.67 28.18 L26.52 28.45 L25.44 28.91 L24.47 29.53 Z"/><path d="M24 29.76 L11.27 29.73 L10.31 29.51 L9.42 29.09 L8.65 28.47 L8.03 27.7 L7.61 26.81 L7.47 26.34 L7.37 25.61 L7.37 8.39 L7.53 7.42 L7.91 6.51 L8.48 5.71 L9.21 5.05 L9.85 4.68 L10.31 4.49 L11.02 4.3 L11.76 4.24 L30.49 4.25 L30.98 4.3 L31.69 4.49 L32.15 4.68 L32.79 5.05 L33.35 5.53 L33.97 6.3 L34.39 7.19 L34.61 8.15 L34.64 22.37"/><path d="M17.92 23.6 V10.84 H21.88 A4.05 4.05 0 0 1 21.88 18.94 H17.92"/><path d="M21 29.76 V38.56"/></g><g data-part="mark"><path class="s ac" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M11.76 4.24 H30.24 A4.4 4.4 0 0 1 34.64 8.64 V25.36 A4.4 4.4 0 0 1 30.24 29.76 H11.76 A4.4 4.4 0 0 1 7.36 25.36 V8.64 A4.4 4.4 0 0 1 11.76 4.24 Z"/><path class="i" d="M21 29.76 V38.56"/><path class="ko i" d="M17.92 23.6 V10.84 H21.88 A4.05 4.05 0 0 1 21.88 18.94 H17.92"/></g><path class="gap b" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/><g data-part="mark"><path class="i" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M11.76 4.24 H30.24 A4.4 4.4 0 0 1 34.64 8.64 V25.36 A4.4 4.4 0 0 1 30.24 29.76 H11.76 A4.4 4.4 0 0 1 7.36 25.36 V8.64 A4.4 4.4 0 0 1 11.76 4.24 Z" fill="#4A90FF" stroke="#4A90FF"/><path d="M21 29.76 V38.56" fill="none" stroke="#4A90FF"/><path d="M17.92 23.6 V10.84 H21.88 A4.05 4.05 0 0 1 21.88 18.94 H17.92" fill="none" stroke="#fff"/></g><path d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 5, cycles: 1, tone: "none", sfx: "clink", part: "base"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 700, sfx: "sparkle", delay: 150}],
};
