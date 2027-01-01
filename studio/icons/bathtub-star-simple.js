// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bathtub-star-simple",
  label: "Bathtub star simple",
  group: "Room & key actions",
  story: "Water laps, star twirls",
  color: "#FF9F43",
  accent: "#5B7CFF",
  body: "ceramic",
  size: 2.4,
  simple: "bathtub-star",
  line: `<g data-part="base"><path class="s n" d="M35.03 22.28 L6.48 22.28 L6.48 26.24 L6.61 27.69 L6.83 28.64 L7.16 29.55 L7.86 30.83 L8.44 31.61 L9.1 32.32 L9.85 32.95 L10.66 33.48 L11.98 34.1 L12.91 34.37 L13.87 34.54 L14.84 34.6 L21.74 34.6 L22.21 33.87 L22.55 32.34 L22.88 31.62 L23.25 30.93 L24.26 29.72 L24.89 29.22 L26.35 28.5 L27.97 28.14 L29.48 27.96 L29.94 27.59 L30.2 26.92 L30.56 26.33 L30.88 25.58 L31.78 24.3 L32.34 23.77 L33.61 22.91 L34.32 22.67 Z"/><path d="M3.84 22.28 L35.42 22.28 M6.48 22.28 L6.49 26.74 L6.61 27.72 L6.84 28.68 L7.29 29.84 L7.91 30.91 L8.67 31.88 L9.57 32.73 L10.59 33.44 L11.47 33.89 L12.64 34.3 L13.61 34.51 L14.84 34.6 L21.99 34.6 M12.2 34.6 L10.88 38.12"/><path d="M9.12 22.28 V9.96 A5.06 5.06 0 0 1 19.24 9.96"/><circle class="pt" cx="19.24" cy="15.77" r="2.4"/></g><g data-part="mark"><path class="s ac" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M6.48 22.28 V26.24 A8.36 8.36 0 0 0 14.84 34.6 H27.16 A8.36 8.36 0 0 0 35.52 26.24 V22.28"/><path class="i" d="M12.2 34.6 L10.88 38.12"/><path class="i" d="M29.8 34.6 L31.12 38.12"/><path class="i" d="M9.12 22.28 V9.96 A5.06 5.06 0 0 1 19.24 9.96"/><path class="ko i" d="M3.84 22.28 H38.16"/><circle class="pt" cx="19.24" cy="15.77" r="2.4"/></g><path class="gap b" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/><g data-part="mark"><path class="i" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M6.48 22.28 V26.24 A8.36 8.36 0 0 0 14.84 34.6 H27.16 A8.36 8.36 0 0 0 35.52 26.24 V22.28" fill="#FF9F43" stroke="#FF9F43"/><path d="M12.2 34.6 L10.88 38.12" fill="none" stroke="#FF9F43"/><path d="M29.8 34.6 L31.12 38.12" fill="none" stroke="#FF9F43"/><path d="M9.12 22.28 V9.96 A5.06 5.06 0 0 1 19.24 9.96" fill="none" stroke="#FF9F43"/><path d="M3.84 22.28 H38.16" fill="none" stroke="#fff"/><circle cx="19.24" cy="15.77" r="2.4" fill="#FF9F43"/></g><path d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 4, cycles: 1, tone: "none", sfx: "bubble", part: "base"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 700, sfx: "sparkle", delay: 150}],
};
