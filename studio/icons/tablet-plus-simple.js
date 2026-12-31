// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "tablet-plus-simple",
  label: "Tablet plus simple",
  group: "Device actions",
  story: "Tablet tilts, plus spins in",
  color: "#14B8A6",
  accent: "#5B7CFF",
  body: "glass",
  size: 0.8,
  simple: "tablet-plus",
  line: `<g data-part="base"><path class="s n" d="M23.21 38.56 L9.95 38.53 L8.99 38.31 L8.1 37.89 L7.33 37.27 L6.71 36.5 L6.29 35.61 L6.15 35.14 L6.04 34.16 L6.04 8.64 L6.15 7.66 L6.29 7.19 L6.71 6.3 L7.33 5.53 L7.7 5.2 L8.53 4.68 L9.46 4.35 L9.95 4.27 L32.05 4.27 L33.01 4.49 L33.9 4.91 L34.67 5.53 L35.29 6.3 L35.71 7.19 L35.85 7.66 L35.96 8.64 L35.96 22.87 L34.23 23.6 L32.64 24.4 L31.39 25.75 L30.87 26.47 L30.24 28.2 L30.16 30.11 L28.33 30.23 L27.43 30.46 L25.8 31.29 L25.1 31.88 L24 33.3 L23.29 34.96 L23.2 36.75 L23.25 37.65 Z"/><path d="M23.36 38.56 L10.44 38.56 L9.7 38.5 L8.76 38.23 L8.1 37.89 L7.7 37.6 L7 36.9 L6.48 36.07 L6.15 35.14 L6.04 34.16 L6.04 8.64 L6.1 7.9 L6.29 7.19 L6.59 6.51 L7 5.9 L7.7 5.2 L8.53 4.68 L9.46 4.35 L10.19 4.25 L31.81 4.25 L32.54 4.35 L33.01 4.49 L33.9 4.91 L34.67 5.53 L35.29 6.3 L35.71 7.19 L35.93 8.15 L35.96 23.01"/><path d="M18.36 31.52 H23.64"/></g><g data-part="mark"><path class="liq" d="M36.5 29.5 V43.5 M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M10.44 4.24 H31.56 A4.4 4.4 0 0 1 35.96 8.64 V34.16 A4.4 4.4 0 0 1 31.56 38.56 H10.44 A4.4 4.4 0 0 1 6.04 34.16 V8.64 A4.4 4.4 0 0 1 10.44 4.24 Z"/><path class="ko i" d="M18.36 31.52 H23.64"/></g><path class="gap i" d="M36.5 29.5 V43.5"/><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M36.5 29.5 V43.5"/><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M10.44 4.24 H31.56 A4.4 4.4 0 0 1 35.96 8.64 V34.16 A4.4 4.4 0 0 1 31.56 38.56 H10.44 A4.4 4.4 0 0 1 6.04 34.16 V8.64 A4.4 4.4 0 0 1 10.44 4.24 Z" fill="#14B8A6" stroke="#14B8A6"/><path d="M18.36 31.52 H23.64" fill="none" stroke="#fff"/></g><path d="M36.5 29.5 V43.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 29.5 V43.5" fill="none" stroke="#5B7CFF"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 5, cycles: 1, tone: "none", sfx: "click", part: "base"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 520, sfx: "add", delay: 150}],
};
