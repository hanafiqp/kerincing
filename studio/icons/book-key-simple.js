// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "book-key-simple",
  label: "Book key simple",
  group: "Reading actions",
  story: "Page turns, key turns",
  color: "#7C5CFF",
  accent: "#FF8F4A",
  body: "paper",
  size: 0.6,
  simple: "book-key",
  line: `<g data-part="base"><path class="s" d="M7.8 32.84 L7.81 9.71 L7.9 8.99 L8.19 8.05 L8.67 7.2 L9.13 6.63 L9.68 6.13 L10.51 5.61 L11.43 5.27 L12.39 5.13 L31.56 5.12 L32.05 5.16 L32.51 5.3 L32.95 5.52 L33.34 5.81 L33.8 6.37 L34.02 6.81 L34.16 7.27 L34.2 7.76 L34.2 28 L12.64 28 L11.67 28.1 L10.96 28.3 L10.29 28.61 L9.49 29.17 L8.97 29.69 L8.41 30.49 L8.1 31.16 L7.86 32.11 L7.8 32.84"/><path d="M7.8 32.84 L7.86 33.57 L8.02 34.29 L8.29 34.97 L8.67 35.6 L9.31 36.35 L9.88 36.81 L10.51 37.19 L11.19 37.46 L11.91 37.62 L12.64 37.68 L22.3 37.68"/></g><g data-part="mark"><path class="s ac" d="M36.8 40.4 A4.2 4.2 0 0 1 32.6 44.6 A4.2 4.2 0 0 1 28.4 40.4 A4.2 4.2 0 0 1 32.6 36.2 A4.2 4.2 0 0 1 36.8 40.4 Z"/><path class="liq" d="M35.6 37.4 L43.8 29.2 M40 33 L43.6 36.6"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M7.8 32.84 V9.96 A4.84 4.84 0 0 1 12.64 5.12 H31.56 A2.64 2.64 0 0 1 34.2 7.76 V28 H12.64 A4.84 4.84 0 0 0 7.8 32.84"/><path class="i" d="M7.8 32.84 A4.84 4.84 0 0 0 12.64 37.68 H34.2 V28"/></g><path class="gap b" d="M36.8 40.4 A4.2 4.2 0 0 1 32.6 44.6 A4.2 4.2 0 0 1 28.4 40.4 A4.2 4.2 0 0 1 32.6 36.2 A4.2 4.2 0 0 1 36.8 40.4 Z"/><path class="gap i" d="M35.6 37.4 L43.8 29.2"/><path class="gap i" d="M40 33 L43.6 36.6"/><g data-part="mark"><path class="i" d="M36.8 40.4 A4.2 4.2 0 0 1 32.6 44.6 A4.2 4.2 0 0 1 28.4 40.4 A4.2 4.2 0 0 1 32.6 36.2 A4.2 4.2 0 0 1 36.8 40.4 Z"/><path class="i" d="M35.6 37.4 L43.8 29.2"/><path class="i" d="M40 33 L43.6 36.6"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M7.8 32.84 V9.96 A4.84 4.84 0 0 1 12.64 5.12 H31.56 A2.64 2.64 0 0 1 34.2 7.76 V28 H12.64 A4.84 4.84 0 0 0 7.8 32.84" fill="#7C5CFF" stroke="#7C5CFF"/><path d="M7.8 32.84 A4.84 4.84 0 0 0 12.64 37.68 H34.2 V28" fill="none" stroke="#7C5CFF"/></g><path d="M36.8 40.4 A4.2 4.2 0 0 1 32.6 44.6 A4.2 4.2 0 0 1 28.4 40.4 A4.2 4.2 0 0 1 32.6 36.2 A4.2 4.2 0 0 1 36.8 40.4 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M35.6 37.4 L43.8 29.2" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M40 33 L43.6 36.6" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.8 40.4 A4.2 4.2 0 0 1 32.6 44.6 A4.2 4.2 0 0 1 28.4 40.4 A4.2 4.2 0 0 1 32.6 36.2 A4.2 4.2 0 0 1 36.8 40.4 Z" fill="none" stroke="#FF8F4A"/><path d="M35.6 37.4 L43.8 29.2" fill="none" stroke="#FF8F4A"/><path d="M40 33 L43.6 36.6" fill="none" stroke="#FF8F4A"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.8, sfx: "rustle", part: "base"}, {part: "mark", verb: "ring", pivot: [36.5, 36.5], amp: 24, cycles: 1, tone: "none", sfx: "turn", delay: 150}],
};
