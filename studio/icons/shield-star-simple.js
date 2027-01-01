// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "shield-star-simple",
  label: "Shield star simple",
  group: "Money actions",
  story: "Shield takes a hit, star twirls",
  color: "#6C8CFF",
  body: "metal",
  size: 1.5,
  simple: "shield-star",
  line: `<g data-part="shield"><path class="s n" d="M22.66 37.71 L20 38.88 L17.34 37.71 L15.28 36.53 L13.38 35.18 L11.66 33.66 L10.42 32.32 L9.31 30.88 L8.36 29.34 L7.74 28.12 L7.05 26.42 L6.54 24.62 L6.2 22.73 L6.07 21.26 L6.05 9.45 L20 4.32 L33.95 9.45 L33.95 20.25 L33.8 22.73 L31.79 24.29 L31.26 24.95 L29.8 27.83 L29.12 28.01 L27.37 28.21 L25.66 28.77 L24.89 29.22 L24.23 29.77 L23.68 30.42 L22.7 31.85 L22.46 32.67 L22.13 34.35 L22.14 35.21 L22.3 36.06 L22.61 36.89 Z"/><path d="M22.87 37.6 L21.57 38.23 L20 38.88 L18.21 38.13 L16.71 37.37 L15.28 36.53 L14.12 35.74 L13.02 34.89 L11.98 33.97 L11.02 33 L10.13 31.97 L9.31 30.88 L8.58 29.74 L7.74 28.12 L7.05 26.42 L6.54 24.62 L6.2 22.73 L6.09 21.51 L6.05 20.5 L6.05 9.45 L20 4.32 L33.95 9.45 L33.95 20.5 L33.91 21.51 L33.8 22.73"/></g><g data-part="mark"><path class="s ac" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/></g>`,
  glyph: `<g data-part="shield"><path class="b" d="M20 4.32 L33.95 9.45 V20.25 C33.95 29.25 28.1 35.82 20 38.88 C11.9 35.82 6.05 29.25 6.05 20.25 V9.45 Z"/></g><path class="gap b" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/><g data-part="mark"><path class="i" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="shield"><path d="M20 4.32 L33.95 9.45 V20.25 C33.95 29.25 28.1 35.82 20 38.88 C11.9 35.82 6.05 29.25 6.05 20.25 V9.45 Z" fill="#6C8CFF" stroke="#6C8CFF"/></g><path d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z" fill="none" stroke="#6C8CFF"/></g></g></svg>`,
  parts: {shield: null, mark: null},
  motion: [{verb: "press", part: "shield", depth: 2, sfx: "clink"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 700, sfx: "sparkle", delay: 150}],
};
