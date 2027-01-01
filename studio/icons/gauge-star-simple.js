// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "gauge-star-simple",
  label: "Gauge star simple",
  group: "Chart actions",
  story: "Needle swings, star twirls",
  color: "#FF5F57",
  body: "metal",
  size: 0.5,
  simple: "gauge-star",
  line: `<g data-part="base"><path class="liq" d="M7.36 33.72 L6.49 32.21 L5.78 30.61 L5.45 29.66 L5.19 28.7 L4.86 26.98 L4.73 25.24 L4.78 23.49 L5.01 21.76 L5.43 20.07 L6.03 18.42 L6.81 16.86 L7.32 16 L7.89 15.18 L9 13.83 L10.25 12.61 L11.02 11.97 L11.83 11.38 L13.32 10.48 L14.91 9.74 L16.56 9.17 L18.27 8.78 L20 8.58 L21 8.55 L22 8.58 L23.73 8.78 L24.71 8.98 L25.68 9.24 L27.32 9.83 L28.9 10.6 L30.38 11.52 L31.18 12.12 L31.94 12.77 L33.17 14.01 L34.26 15.38 L35.19 16.86 L35.97 18.42 L36.57 20.07 L36.83 21.03 L37.03 22.01"/><path class="liq" d="M21 24.92 L28.48 16.56"/><circle class="pt" cx="21" cy="24.92" r="3.4"/></g><g data-part="mark"><path class="liq" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/></g>`,
  glyph: `<g data-part="base"><path class="i o" d="M7.36 33.72 A16.28 16.28 0 1 1 34.64 33.72"/><path class="i o" d="M21 24.92 L28.48 16.56"/><circle class="pt" cx="21" cy="24.92" r="3.4"/></g><path class="gap b" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/><g data-part="mark"><path class="i o" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M7.36 33.72 A16.28 16.28 0 1 1 34.64 33.72" fill="none" stroke="#FF5F57" stroke-width="4.8"/><path d="M21 24.92 L28.48 16.56" fill="none" stroke="#FF5F57" stroke-width="4.8"/><circle cx="21" cy="24.92" r="3.4" fill="#FF5F57"/></g><path d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z" fill="none" stroke="#FF5F57" stroke-width="4.8"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 6, cycles: 1, tone: "none", sfx: "level", part: "base"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 700, sfx: "sparkle", delay: 150}],
};
