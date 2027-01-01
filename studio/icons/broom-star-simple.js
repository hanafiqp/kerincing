// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "broom-star-simple",
  label: "Broom star simple",
  group: "Laundry & cleaning actions",
  story: "Broom sweeps, star twirls",
  color: "#F59F00",
  accent: "#5B7CFF",
  body: "wood",
  size: 0.4,
  simple: "broom-star",
  line: `<g data-part="base"><path class="s n" d="M22.16 33.29 L18.24 39.45 L3.3 24.52 L13.57 17.98 L14.8 16.93 L16.08 16.19 L16.94 15.86 L18.21 15.63 L19.45 15.7 L20.61 16.07 L21.32 16.49 L21.98 17.04 L26 21.1 L26.68 22.15 L26.96 22.91 L27.11 23.71 L27.12 24.54 L27 25.38 L26.74 26.24 L26.35 27.1 L25.51 28.36 L23.31 30.77 L22.87 31.65 L22.72 31.8 L22.44 32.74 Z"/><path d="M35.66 7.09 L23.84 18.91 M22.11 33.37 L18.24 39.45 L3.3 24.52 L13.57 17.98 L14.59 17.09 L15.65 16.4 L16.51 16.01 L17.58 15.71 L18.63 15.62 L19.65 15.74 L20.23 15.91 L20.79 16.16 L21.32 16.49 L21.82 16.89 L25.86 20.94 L26.38 21.61 L26.84 22.52 L27.05 23.3 L27.13 24.12 L27.08 24.96 L26.89 25.81 L26.56 26.67 L26.1 27.53 L25.51 28.36 L24.78 29.18 L24.65 29.39 M13.57 17.98 L24.78 29.18 M19.18 23.57 L10.77 31.98"/></g><g data-part="mark"><path class="s ac" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M13.57 17.98 C16.37 15.18 19.79 14.87 21.98 17.04 L25.71 20.78 C27.88 22.96 27.57 26.38 24.78 29.18 L18.24 39.45 L3.3 24.52 Z"/><path class="i" d="M35.66 7.09 L23.84 18.91"/><path class="ko i" d="M13.57 17.98 L24.78 29.18"/><path class="ko i" d="M19.18 23.57 L10.77 31.98"/></g><path class="gap b" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/><g data-part="mark"><path class="i" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M13.57 17.98 C16.37 15.18 19.79 14.87 21.98 17.04 L25.71 20.78 C27.88 22.96 27.57 26.38 24.78 29.18 L18.24 39.45 L3.3 24.52 Z" fill="#F59F00" stroke="#F59F00"/><path d="M35.66 7.09 L23.84 18.91" fill="none" stroke="#F59F00"/><path d="M13.57 17.98 L24.78 29.18" fill="none" stroke="#fff"/><path d="M19.18 23.57 L10.77 31.98" fill="none" stroke="#fff"/></g><path d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 8, cycles: 1, tone: "none", sfx: "swoosh", part: "base"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 700, sfx: "sparkle", delay: 150}],
};
