// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bathtub-check-simple",
  label: "Bathtub check simple",
  group: "Room & key actions",
  story: "Water laps, check lands",
  color: "#FF9F43",
  accent: "#2FC274",
  body: "ceramic",
  size: 2.4,
  simple: "bathtub-check",
  line: `<g data-part="base"><path class="s n" d="M33.56 31.61 L34.14 30.83 L34.63 29.99 L35.02 29.1 L35.29 28.17 L35.51 26.73 L35.52 22.28 L6.48 22.28 L6.54 27.21 L6.71 28.17 L7.16 29.55 L7.6 30.42 L8.13 31.23 L9.1 32.32 L9.85 32.95 L10.66 33.48 L11.98 34.1 L12.91 34.37 L14.35 34.59 L23.22 34.6 L23.75 34.22 L24.25 33.39 L24.57 33.02 L25.94 31.71 L26.76 31.22 L27.68 30.87 L28.68 30.68 L29.65 30.61 L30.66 30.71 L31.68 31 L33.16 31.77 Z"/><path d="M3.84 22.28 L38.16 22.28 M6.48 22.28 L6.49 26.74 L6.61 27.72 L6.92 28.92 L7.4 30.06 L8.05 31.11 L8.84 32.06 L9.38 32.57 L9.97 33.03 L10.8 33.56 L11.7 33.99 L12.64 34.3 L13.85 34.54 L14.84 34.6 L23.46 34.6 M33.49 31.7 L34.23 30.7 L34.71 29.84 L35.08 28.92 L35.34 27.96 L35.46 27.23 L35.52 26.49 L35.52 22.28 M12.2 34.6 L10.88 38.12"/><path d="M9.12 22.28 V9.96 A5.06 5.06 0 0 1 19.24 9.96"/><circle class="pt" cx="19.24" cy="15.77" r="2.4"/></g><g data-part="mark"><path class="liq" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M6.48 22.28 V26.24 A8.36 8.36 0 0 0 14.84 34.6 H27.16 A8.36 8.36 0 0 0 35.52 26.24 V22.28"/><path class="i" d="M12.2 34.6 L10.88 38.12"/><path class="i" d="M29.8 34.6 L31.12 38.12"/><path class="i" d="M9.12 22.28 V9.96 A5.06 5.06 0 0 1 19.24 9.96"/><path class="ko i" d="M3.84 22.28 H38.16"/><circle class="pt" cx="19.24" cy="15.77" r="2.4"/></g><path class="gap i" d="M29.5 37 L34.5 42 L43.5 31.5"/><g data-part="mark"><path class="i" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M6.48 22.28 V26.24 A8.36 8.36 0 0 0 14.84 34.6 H27.16 A8.36 8.36 0 0 0 35.52 26.24 V22.28" fill="#FF9F43" stroke="#FF9F43"/><path d="M12.2 34.6 L10.88 38.12" fill="none" stroke="#FF9F43"/><path d="M29.8 34.6 L31.12 38.12" fill="none" stroke="#FF9F43"/><path d="M9.12 22.28 V9.96 A5.06 5.06 0 0 1 19.24 9.96" fill="none" stroke="#FF9F43"/><path d="M3.84 22.28 H38.16" fill="none" stroke="#fff"/><circle cx="19.24" cy="15.77" r="2.4" fill="#FF9F43"/></g><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#2FC274"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 4, cycles: 1, tone: "none", sfx: "bubble", part: "base"}, {verb: "pop", part: "mark", scale: 1.35, sfx: "success", delay: 150}],
};
