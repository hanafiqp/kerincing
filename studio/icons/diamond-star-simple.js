// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "diamond-star-simple",
  label: "Diamond star simple",
  group: "Everyday actions",
  story: "Gem glints, star twirls",
  color: "#22B8F0",
  accent: "#FFC83D",
  body: "glass",
  size: 0.4,
  simple: "diamond-star",
  line: `<g data-part="gem"><path class="s n" d="M22.95 37.84 L22 39 L4 17 L12 6 L32 6 L40 17 L35.89 22.02 L33.28 23.09 L32.51 23.61 L31.83 24.28 L30.77 25.87 L29.99 27.43 L29.49 27.96 L27.64 28.2 L26.66 28.43 L25.76 28.81 L24.86 29.27 L23.49 30.61 L22.96 31.41 L22.57 32.28 L22.16 34.14 L22.15 35.1 L22.3 36.04 L22.62 36.96 Z"/><path d="M22.95 37.84 L22 39 L4 17 L12 6 L32 6 L40 17 L35.74 22.21 M4 17 L40 17"/></g><g data-part="mark"><path class="s ac" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/></g>`,
  glyph: `<g data-part="gem"><path class="b" d="M12 6 H32 L40 17 L22 39 L4 17 Z"/><path class="ko i" d="M4 17 H40"/></g><path class="gap b" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/><g data-part="mark"><path class="i" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="gem"><path d="M12 6 H32 L40 17 L22 39 L4 17 Z" fill="#22B8F0" stroke="#22B8F0"/><path d="M4 17 H40" fill="none" stroke="#fff"/></g><path d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {gem: null, mark: null},
  motion: [{verb: "ring", part: "gem", pivot: [24, 42], amp: 8, cycles: 1, tone: "none", sfx: "sparkle"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 700, sfx: "sparkle", delay: 150}],
};
