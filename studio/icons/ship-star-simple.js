// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "ship-star-simple",
  label: "Ship star simple",
  group: "Rides",
  story: "Ship rocks, star twirls",
  color: "#4F7BFF",
  accent: "#FFC83D",
  body: "metal",
  size: 9,
  simple: "ship-star",
  line: `<g data-part="base"><path class="s n" d="M24.44 29.32 L8.24 29.32 L4.72 20.96 L21 15.68 L37.28 20.96 L36.91 21.84 L36.29 22.3 L35.09 22.37 L33.94 22.74 L32.89 23.39 L31.94 24.13 L31.17 25.11 L30.31 26.72 L29.88 27.76 L26.34 28.52 L25.2 29.1 Z"/><path d="M8.24 29.32 L4.72 20.96 L21 15.68 L37.28 20.96 L36.8 22.09 M10.88 18.76 L10.88 9.52 L31.12 9.52 L31.12 18.76 M21 9.52 L21 4.68"/><path d="M4.28 36.36 L5.54 36.27 L6.18 36.13 L6.74 35.95 L7.56 35.57 L9.46 34.43 L10.51 34.01 L11.59 33.78 L12.64 33.72 L13.9 33.81 L14.53 33.94 L15.09 34.12 L16.05 34.57 L17.89 35.68 L18.55 35.96 L19.11 36.14 L19.97 36.3 L20.72 36.36 L21.54 36.34 L22.26 36.27"/></g><g data-part="mark"><path class="s ac" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M8.24 29.32 L4.72 20.96 L21 15.68 l16.28 5.28 l-3.52 8.36 Z"/><path class="i" d="M10.88 18.76 V9.52 h20.24 V18.76"/><path class="i" d="M21 9.52 V4.68"/><path class="i" d="M4.28 36.36 c4.14 0 4.14 -2.64 8.36 -2.64 s4.14 2.64 8.36 2.64 s4.14 -2.64 8.36 -2.64 s4.14 2.64 8.36 2.64"/></g><path class="gap b" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/><g data-part="mark"><path class="i" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M8.24 29.32 L4.72 20.96 L21 15.68 l16.28 5.28 l-3.52 8.36 Z" fill="#4F7BFF" stroke="#4F7BFF"/><path d="M10.88 18.76 V9.52 h20.24 V18.76" fill="none" stroke="#4F7BFF"/><path d="M21 9.52 V4.68" fill="none" stroke="#4F7BFF"/><path d="M4.28 36.36 c4.14 0 4.14 -2.64 8.36 -2.64 s4.14 2.64 8.36 2.64 s4.14 -2.64 8.36 -2.64 s4.14 2.64 8.36 2.64" fill="none" stroke="#4F7BFF"/></g><path d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 5, cycles: 1, tone: "none", sfx: "ship-horn", part: "base"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 700, sfx: "sparkle", delay: 150}],
};
