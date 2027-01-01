// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "coffee-cup-star-simple",
  label: "Coffee cup star simple",
  group: "Kitchen & dining actions",
  story: "Cup clinks, star twirls",
  color: "#F26B3A",
  accent: "#5B7CFF",
  body: "ceramic",
  size: 0.3,
  simple: "coffee-cup-star",
  line: `<g data-part="base"><path class="s n" d="M21.99 36.3 L15.23 36.35 L14.25 36.24 L13.28 36.02 L11.9 35.49 L10.63 34.74 L9.5 33.78 L8.54 32.65 L8.02 31.82 L7.59 30.93 L7.14 29.52 L6.98 28.55 L6.92 27.56 L6.92 16.12 L29.8 16.12 L29.8 27.56 L29.56 27.9 L27.51 28.2 L26.47 28.51 L25.42 28.94 L24.48 29.52 L23.74 30.3 L23.06 31.14 L22.62 32.11 L22.47 32.62 L22.16 34.18 L22.31 35.78 Z"/><path d="M22.23 36.27 L21 36.36 L15.47 36.36 L14.49 36.27 L13.52 36.08 L12.81 35.87 L12.13 35.59 L11.46 35.26 L10.83 34.88 L10.23 34.44 L9.67 33.95 L9.16 33.42 L8.69 32.85 L8.14 32.03 L7.59 30.93 L7.2 29.76 L6.98 28.55 L6.92 27.56 L6.92 16.12 L29.8 16.12 L29.8 27.56"/><path d="M29.8 19.64 L32.5 19.67 L33.23 19.8 L33.71 19.95 L34.38 20.27 L35.2 20.84 L35.72 21.38 L36.15 21.99"/><path d="M13.96 5.56 v4.4"/><path d="M22.76 5.56 v4.4"/></g><g data-part="mark"><path class="s ac" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M6.92 16.12 h22.88 v11.44 a8.8 8.8 0 0 1 -8.8 8.8 h-5.28 A8.8 8.8 0 0 1 6.92 27.56 Z"/><path class="i" d="M29.8 19.64 h2.2 a4.84 4.84 0 0 1 0 9.68 h-2.38"/><path class="i" d="M13.96 5.56 v4.4"/><path class="i" d="M22.76 5.56 v4.4"/></g><path class="gap b" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/><g data-part="mark"><path class="i" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M6.92 16.12 h22.88 v11.44 a8.8 8.8 0 0 1 -8.8 8.8 h-5.28 A8.8 8.8 0 0 1 6.92 27.56 Z" fill="#F26B3A" stroke="#F26B3A"/><path d="M29.8 19.64 h2.2 a4.84 4.84 0 0 1 0 9.68 h-2.38" fill="none" stroke="#F26B3A"/><path d="M13.96 5.56 v4.4" fill="none" stroke="#F26B3A"/><path d="M22.76 5.56 v4.4" fill="none" stroke="#F26B3A"/></g><path d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 5, cycles: 1, tone: "none", sfx: "clink", part: "base"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 700, sfx: "sparkle", delay: 150}],
};
