// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "tag-bolt-simple",
  label: "Tag bolt simple",
  group: "Goals & flags",
  story: "Tag swings, bolt zaps",
  color: "#FFB020",
  accent: "#5B7CFF",
  body: "paper",
  size: 0.5,
  simple: "tag-bolt",
  line: `<g data-part="base"><path class="s n" d="M25.03 36.68 L24.63 36.96 L23.76 37.38 L23.29 37.51 L22.32 37.62 L21.83 37.59 L20.88 37.38 L20.01 36.96 L19.61 36.68 L6.48 23.6 L5.86 22.84 L5.42 21.96 L5.28 21.49 L5.16 20.52 L5.16 9.08 L5.19 8.62 L5.43 7.73 L5.89 6.94 L6.54 6.29 L7.33 5.83 L8.22 5.59 L20.12 5.56 L21.09 5.68 L21.56 5.82 L22.44 6.26 L23.2 6.88 L36.28 20.01 L36.79 20.83 L37.11 21.75 L36.16 22.2 L35.27 22.75 L34.46 23.36 L33.73 24.1 L31.97 26.25 L31.03 27.52 L30.09 28.53 L29.32 29.64 L27.6 31.61 L26.33 33.27 L25.94 33.88 L25.32 35.95 Z"/><path d="M25.03 36.68 L24.42 37.08 L23.76 37.38 L23.29 37.51 L22.56 37.61 L21.83 37.59 L21.12 37.45 L20.43 37.19 L19.8 36.83 L19.24 36.36 L6.48 23.6 L5.86 22.84 L5.52 22.19 L5.35 21.73 L5.17 20.77 L5.16 9.08 L5.19 8.6 L5.36 7.9 L5.67 7.25 L5.95 6.86 L6.46 6.35 L7.06 5.95 L7.73 5.69 L8.44 5.57 L20.12 5.56 L21.09 5.68 L22.01 6.02 L22.64 6.4 L23.2 6.88 L35.96 19.64 L36.43 20.2 L36.68 20.62 L36.98 21.28 L37.11 21.75"/><circle class="pt" cx="13.96" cy="14.36" r="2.6"/></g><g data-part="mark"><path class="liq" d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M5.16 9.08 A3.52 3.52 0 0 1 8.68 5.56 H20.12 A4.4 4.4 0 0 1 23.2 6.88 L35.96 19.64 A4.4 4.4 0 0 1 35.96 25.8 L25.4 36.36 A4.4 4.4 0 0 1 19.24 36.36 L6.48 23.6 A4.4 4.4 0 0 1 5.16 20.52 Z"/><circle class="ko pt" cx="13.96" cy="14.36" r="2.6"/></g><path class="gap i" d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2"/><g data-part="mark"><path class="i" d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M5.16 9.08 A3.52 3.52 0 0 1 8.68 5.56 H20.12 A4.4 4.4 0 0 1 23.2 6.88 L35.96 19.64 A4.4 4.4 0 0 1 35.96 25.8 L25.4 36.36 A4.4 4.4 0 0 1 19.24 36.36 L6.48 23.6 A4.4 4.4 0 0 1 5.16 20.52 Z" fill="#FFB020" stroke="#FFB020"/><circle cx="13.96" cy="14.36" r="2.6" fill="#fff"/></g><path d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 4.5], amp: 11, cycles: 1, tone: "none", sfx: "rustle", part: "base"}, {verb: "pop", part: "mark", scale: 1.35, sfx: "zap", delay: 150}],
};
