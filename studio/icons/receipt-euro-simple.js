// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "receipt-euro-simple",
  label: "Receipt euro simple",
  group: "Money actions",
  story: "Receipt feeds, euro spins",
  color: "#14B8A6",
  accent: "#3F9BFF",
  body: "paper",
  size: 0.3,
  simple: "receipt-euro",
  line: `<g data-part="base"><path class="s n" d="M29.38 24.92 L8.68 24.92 L8.68 5.56 L12.82 8.64 L16.87 5.56 L21.01 8.64 L25.15 5.56 L29.2 8.64 L33.32 5.56 L33.32 22.93 L33.18 23.18 L32.85 23.34 L32.34 23.46 L32.19 23.59 L31.68 23.73 L31.55 23.87 L30.89 24.09 L30.76 24.25 L30.29 24.44 L30.17 24.6 L29.55 24.89 Z"/><path class="s n" d="M29.38 24.92 L8.68 24.92 L8.68 37.24 L12.82 34.16 L16.87 37.24 L21.01 34.16 L21.39 34.44 L21.93 34 L22.45 33.06 L22.78 32.63 L23.48 31.84 L23.85 31.47 L24.32 31.17 L24.61 30.8 L25.72 28.75 L26.59 27.63 L28.25 25.89 L29.02 25.29 Z"/><path d="M8.68 24.92 L8.68 5.56 L12.82 8.64 L16.87 5.56 L21.01 8.64 L25.15 5.56 L29.2 8.64 L33.32 5.56 L33.32 22.93 M15.72 17.88 L26.28 17.88"/><path d="M8.68 24.92 L8.68 37.24 L12.82 34.16 L16.87 37.24 L21.01 34.16 L21.6 34.6 M15.72 25.36 L22.76 25.36"/></g><g data-part="mark"><path class="liq" d="M43 31.4 A7.6 7.6 0 1 0 43 41.6 M27.8 36.5 H38.4"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M8.68 24.92 V5.56 l4.14 3.08 l4.05 -3.08 l4.14 3.08 l4.14 -3.08 l4.05 3.08 L33.32 5.56 v19.36"/><path class="b" d="M8.68 24.92 v12.32 l4.14 -3.08 l4.05 3.08 l4.14 -3.08 l4.14 3.08 l4.05 -3.08 L33.32 37.24 V24.92"/><path class="ko i" d="M15.72 17.88 h10.56"/><path class="ko i" d="M15.72 25.36 h7.04"/></g><path class="gap b" d="M43 31.4 A7.6 7.6 0 1 0 43 41.6 Z"/><path class="gap i" d="M43 31.4 A7.6 7.6 0 1 0 43 41.6"/><path class="gap i" d="M27.8 36.5 H38.4"/><g data-part="mark"><path class="i" d="M43 31.4 A7.6 7.6 0 1 0 43 41.6"/><path class="i" d="M27.8 36.5 H38.4"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M8.68 24.92 V5.56 l4.14 3.08 l4.05 -3.08 l4.14 3.08 l4.14 -3.08 l4.05 3.08 L33.32 5.56 v19.36" fill="#14B8A6" stroke="#14B8A6"/><path d="M8.68 24.92 v12.32 l4.14 -3.08 l4.05 3.08 l4.14 -3.08 l4.14 3.08 l4.05 -3.08 L33.32 37.24 V24.92" fill="#14B8A6" stroke="#14B8A6"/><path d="M15.72 17.88 h10.56" fill="none" stroke="#fff"/><path d="M15.72 25.36 h7.04" fill="none" stroke="#fff"/></g><path d="M43 31.4 A7.6 7.6 0 1 0 43 41.6 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M43 31.4 A7.6 7.6 0 1 0 43 41.6" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M27.8 36.5 H38.4" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M43 31.4 A7.6 7.6 0 1 0 43 41.6" fill="none" stroke="#3F9BFF"/><path d="M27.8 36.5 H38.4" fill="none" stroke="#3F9BFF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, 2.4], hold: 50, sfx: "rustle", part: "base"}, {part: "mark", verb: "spin", pivot: [36.5, 36.5], turns: 1, duration: 620, sfx: "coin", delay: 150}],
};
