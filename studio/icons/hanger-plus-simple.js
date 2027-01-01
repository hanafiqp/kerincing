// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "hanger-plus-simple",
  label: "Hanger plus simple",
  group: "Laundry & cleaning actions",
  story: "Hanger swings, plus spins in",
  color: "#12B886",
  accent: "#5B7CFF",
  body: "wood",
  size: 0.3,
  simple: "hanger-plus",
  line: `<g data-part="base"><path class="s n" d="M23.21 34.6 L6.48 34.6 L5.64 34.48 L5.27 34.35 L4.66 33.94 L4.2 33.38 L3.92 32.73 L3.81 32.02 L3.89 31.29 L4.17 30.59 L4.39 30.26 L4.98 29.67 L21 18.76 L31.27 25.75 L30.38 27.72 L30.16 28.77 L30.13 29.86 L29.87 30.12 L28.78 30.15 L27.73 30.37 L26.76 30.76 L25.81 31.28 L24.7 32.36 L24.03 33.19 L23.61 34.14 Z"/><path d="M16.16 9.96 L16.22 9.22 L16.39 8.5 L16.78 7.59 L17.19 6.97 L17.7 6.42 L18.49 5.82 L19.15 5.49 L19.85 5.26 L20.83 5.12 L21.58 5.15 L22.31 5.3 L23 5.55 L23.65 5.91 L24.24 6.37 L24.91 7.1 L25.3 7.73 L25.5 8.18 L25.72 8.89 L25.84 9.88 L25.75 10.86 L25.47 11.81 L25.14 12.47 L24.7 13.08 L24.36 13.44 L23.79 13.91 L23.15 14.29 L22.46 14.57 L21.74 14.74 L21 14.8 L21 18.76 M23.36 34.6 L6.48 34.6 L5.84 34.53 L5.27 34.35 L4.66 33.94 L4.2 33.38 L3.92 32.73 L3.81 32.02 L3.89 31.29 L4.17 30.59 L4.51 30.1 L4.98 29.67 L21 18.76 L31.27 25.75"/></g><g data-part="mark"><path class="liq" d="M36.5 29.5 V43.5 M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M21 18.76 L37.02 29.67 C39.13 31.26 38.25 34.6 35.52 34.6 H6.48 C3.75 34.6 2.87 31.26 4.98 29.67 Z"/><path class="i" d="M16.16 9.96 A4.84 4.84 0 1 1 21 14.8 V18.76"/></g><path class="gap i" d="M36.5 29.5 V43.5"/><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M36.5 29.5 V43.5"/><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M21 18.76 L37.02 29.67 C39.13 31.26 38.25 34.6 35.52 34.6 H6.48 C3.75 34.6 2.87 31.26 4.98 29.67 Z" fill="#12B886" stroke="#12B886"/><path d="M16.16 9.96 A4.84 4.84 0 1 1 21 14.8 V18.76" fill="none" stroke="#12B886"/></g><path d="M36.5 29.5 V43.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 29.5 V43.5" fill="none" stroke="#5B7CFF"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 8, cycles: 1, tone: "none", sfx: "clink", part: "base"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 520, sfx: "add", delay: 150}],
};
