// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bathtub-plus-simple",
  label: "Bathtub plus simple",
  group: "Room & key actions",
  story: "Water laps, plus spins in",
  color: "#FF9F43",
  accent: "#5B7CFF",
  body: "ceramic",
  size: 2.4,
  simple: "bathtub-plus",
  line: `<g data-part="base"><path class="s n" d="M35.52 22.78 L35.52 22.28 L6.48 22.28 L6.48 26.24 L6.61 27.69 L6.83 28.64 L7.16 29.55 L7.86 30.83 L8.44 31.61 L9.1 32.32 L9.85 32.95 L10.66 33.48 L11.53 33.92 L12.44 34.25 L13.39 34.47 L14.35 34.59 L23.22 34.6 L24.39 32.69 L25.97 31.18 L27.28 30.5 L28.76 30.17 L29.55 30.17 L30.12 30.01 L30.24 28.57 L30.39 27.84 L30.6 27.1 L31.31 25.79 L32.3 24.73 L32.89 24.32 L34.16 23.61 L34.85 23.4 Z"/><path d="M3.84 22.28 L38.16 22.28 M6.48 22.28 L6.49 26.74 L6.61 27.72 L6.92 28.92 L7.4 30.06 L8.05 31.11 L8.84 32.06 L9.38 32.57 L9.97 33.03 L10.8 33.56 L11.7 33.99 L12.64 34.3 L13.85 34.54 L14.84 34.6 L23.22 34.6 M12.2 34.6 L10.88 38.12"/><path d="M9.12 22.28 V9.96 A5.06 5.06 0 0 1 19.24 9.96"/><circle class="pt" cx="19.24" cy="15.77" r="2.4"/></g><g data-part="mark"><path class="liq" d="M36.5 29.5 V43.5 M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M6.48 22.28 V26.24 A8.36 8.36 0 0 0 14.84 34.6 H27.16 A8.36 8.36 0 0 0 35.52 26.24 V22.28"/><path class="i" d="M12.2 34.6 L10.88 38.12"/><path class="i" d="M29.8 34.6 L31.12 38.12"/><path class="i" d="M9.12 22.28 V9.96 A5.06 5.06 0 0 1 19.24 9.96"/><path class="ko i" d="M3.84 22.28 H38.16"/><circle class="pt" cx="19.24" cy="15.77" r="2.4"/></g><path class="gap i" d="M36.5 29.5 V43.5"/><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M36.5 29.5 V43.5"/><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M6.48 22.28 V26.24 A8.36 8.36 0 0 0 14.84 34.6 H27.16 A8.36 8.36 0 0 0 35.52 26.24 V22.28" fill="#FF9F43" stroke="#FF9F43"/><path d="M12.2 34.6 L10.88 38.12" fill="none" stroke="#FF9F43"/><path d="M29.8 34.6 L31.12 38.12" fill="none" stroke="#FF9F43"/><path d="M9.12 22.28 V9.96 A5.06 5.06 0 0 1 19.24 9.96" fill="none" stroke="#FF9F43"/><path d="M3.84 22.28 H38.16" fill="none" stroke="#fff"/><circle cx="19.24" cy="15.77" r="2.4" fill="#FF9F43"/></g><path d="M36.5 29.5 V43.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 29.5 V43.5" fill="none" stroke="#5B7CFF"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 4, cycles: 1, tone: "none", sfx: "bubble", part: "base"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 520, sfx: "add", delay: 150}],
};
