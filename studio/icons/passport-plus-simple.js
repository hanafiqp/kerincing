// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "passport-plus-simple",
  label: "Passport plus simple",
  group: "Travel actions",
  story: "Passport opens, plus spins in",
  color: "#D9456E",
  accent: "#5B7CFF",
  body: "paper",
  size: 0.3,
  simple: "passport-plus",
  line: `<g data-part="base"><path class="s n" d="M22.96 37.68 L11.71 37.65 L11.22 37.57 L10.29 37.24 L9.46 36.72 L8.76 36.02 L8.24 35.19 L7.91 34.26 L7.8 33.28 L7.8 9.52 L7.91 8.54 L8.05 8.07 L8.24 7.61 L8.76 6.78 L9.46 6.08 L10.29 5.56 L10.75 5.37 L11.22 5.23 L12.2 5.12 L30.29 5.15 L31.25 5.37 L31.71 5.56 L32.54 6.08 L33.24 6.78 L33.76 7.61 L34.09 8.54 L34.2 9.52 L34.2 23.38 L32.19 24.76 L31.2 26.07 L30.44 27.44 L30.13 29.05 L30.11 29.88 L29.59 30.13 L28.75 30.17 L27.99 30.35 L26.45 30.92 L25.11 31.85 L24.57 32.43 L23.79 33.79 L23.45 34.52 L23.26 35.29 L23.21 36.87 Z"/><path class="s lt" d="M26.72 17.88 A5.72 5.72 0 0 1 21 23.6 A5.72 5.72 0 0 1 15.28 17.88 A5.72 5.72 0 0 1 21 12.16 A5.72 5.72 0 0 1 26.72 17.88 Z"/><path d="M23.11 37.68 L12.2 37.68 L11.46 37.62 L10.52 37.35 L10.07 37.13 L9.46 36.72 L8.76 36.02 L8.24 35.19 L7.91 34.26 L7.8 33.28 L7.8 9.52 L7.86 8.78 L8.05 8.07 L8.35 7.39 L8.76 6.78 L9.46 6.08 L10.29 5.56 L10.98 5.29 L11.95 5.13 L30.05 5.13 L31.02 5.29 L31.48 5.45 L32.14 5.79 L32.91 6.41 L33.53 7.18 L33.95 8.07 L34.17 9.03 L34.2 23.38"/><path d="M15.72 30.64 H26.28"/></g><g data-part="mark"><path class="liq" d="M36.5 29.5 V43.5 M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M12.2 5.12 H29.8 A4.4 4.4 0 0 1 34.2 9.52 V33.28 A4.4 4.4 0 0 1 29.8 37.68 H12.2 A4.4 4.4 0 0 1 7.8 33.28 V9.52 A4.4 4.4 0 0 1 12.2 5.12 Z"/><path class="ko i" d="M26.72 17.88 A5.72 5.72 0 0 1 21 23.6 A5.72 5.72 0 0 1 15.28 17.88 A5.72 5.72 0 0 1 21 12.16 A5.72 5.72 0 0 1 26.72 17.88 Z"/><path class="ko i" d="M15.72 30.64 H26.28"/></g><path class="gap i" d="M36.5 29.5 V43.5"/><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M36.5 29.5 V43.5"/><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M12.2 5.12 H29.8 A4.4 4.4 0 0 1 34.2 9.52 V33.28 A4.4 4.4 0 0 1 29.8 37.68 H12.2 A4.4 4.4 0 0 1 7.8 33.28 V9.52 A4.4 4.4 0 0 1 12.2 5.12 Z" fill="#D9456E" stroke="#D9456E"/><path d="M26.72 17.88 A5.72 5.72 0 0 1 21 23.6 A5.72 5.72 0 0 1 15.28 17.88 A5.72 5.72 0 0 1 21 12.16 A5.72 5.72 0 0 1 26.72 17.88 Z" fill="none" stroke="#fff"/><path d="M15.72 30.64 H26.28" fill="none" stroke="#fff"/></g><path d="M36.5 29.5 V43.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 29.5 V43.5" fill="none" stroke="#5B7CFF"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 6, cycles: 1, tone: "none", sfx: "rustle", part: "base"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 520, sfx: "add", delay: 150}],
};
