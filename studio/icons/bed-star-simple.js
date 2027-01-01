// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bed-star-simple",
  label: "Bed star simple",
  group: "Stays",
  story: "Springs give, star twirls",
  color: "#D6336C",
  accent: "#FFC83D",
  body: "wood",
  size: 2,
  simple: "bed-star",
  line: `<g data-part="base"><path class="s n" d="M23.82 29.76 L18.36 29.76 L18.36 20.52 L32.5 20.54 L33.48 20.71 L34.42 21.06 L35.28 21.55 L36.04 22.2 L33.75 22.88 L32.7 23.45 L31.81 24.28 L31.07 25.26 L29.8 27.83 L28.76 28.07 L27.49 28.22 L26.2 28.53 L25.07 29.12 L24.6 29.51 Z"/><path class="s" d="M14.31 21.84 A2.99 2.99 0 0 1 11.32 24.83 A2.99 2.99 0 0 1 8.33 21.84 A2.99 2.99 0 0 1 11.32 18.85 A2.99 2.99 0 0 1 14.31 21.84 Z"/><path d="M4.28 9.96 L4.28 34.6 M4.28 29.76 L23.99 29.76"/><path d="M18.36 29.76 L18.36 20.52 L32.5 20.54 L33.48 20.71 L34.42 21.06 L35.28 21.55 L36.04 22.2"/></g><g data-part="mark"><path class="s ac" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M18.36 29.76 V20.52 h13.64 a5.72 5.72 0 0 1 5.72 5.72 v3.52"/><path class="b" d="M14.31 21.84 A2.99 2.99 0 0 1 11.32 24.83 A2.99 2.99 0 0 1 8.33 21.84 A2.99 2.99 0 0 1 11.32 18.85 A2.99 2.99 0 0 1 14.31 21.84 Z"/><path class="i" d="M4.28 9.96 v24.64"/><path class="i" d="M4.28 29.76 h33.44"/><path class="i" d="M37.72 26.68 L37.72 34.6"/></g><path class="gap b" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/><g data-part="mark"><path class="i" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M18.36 29.76 V20.52 h13.64 a5.72 5.72 0 0 1 5.72 5.72 v3.52" fill="#D6336C" stroke="#D6336C"/><path d="M14.31 21.84 A2.99 2.99 0 0 1 11.32 24.83 A2.99 2.99 0 0 1 8.33 21.84 A2.99 2.99 0 0 1 11.32 18.85 A2.99 2.99 0 0 1 14.31 21.84 Z" fill="#D6336C" stroke="#D6336C"/><path d="M4.28 9.96 v24.64" fill="none" stroke="#D6336C"/><path d="M4.28 29.76 h33.44" fill="none" stroke="#D6336C"/><path d="M37.72 26.68 L37.72 34.6" fill="none" stroke="#D6336C"/></g><path d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 2, sfx: "boing", part: "base"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 700, sfx: "sparkle", delay: 150}],
};
