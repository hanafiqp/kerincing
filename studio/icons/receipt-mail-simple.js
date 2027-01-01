// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "receipt-mail-simple",
  label: "Receipt mail simple",
  group: "Card & cash",
  story: "Receipt feeds, letter hops",
  color: "#14B8A6",
  accent: "#3F9BFF",
  body: "paper",
  size: 0.3,
  simple: "receipt-mail",
  line: `<g data-part="base"><path class="s n" d="M25.44 24.92 L8.68 24.92 L8.68 5.56 L12.82 8.64 L16.87 5.56 L21.01 8.64 L25.15 5.56 L29.2 8.64 L33.32 5.56 L33.32 23.43 L33.08 23.64 L32.78 23.61 L32.51 23.69 L29.96 23.63 L29.33 23.74 L27.42 24.24 L26.47 24.59 L26.22 24.8 Z"/><path class="s n" d="M25.44 24.92 L8.68 24.92 L8.68 37.24 L12.82 34.16 L16.87 37.24 L21.01 34.16 L21.39 34.44 L21.65 34.07 L21.67 31.97 L21.9 30.26 L22.51 28.64 L23.45 27.2 L24.26 26.19 L25.29 25.39 Z"/><path d="M8.68 24.92 L8.68 5.56 L12.82 8.64 L16.87 5.56 L21.01 8.64 L25.15 5.56 L29.2 8.64 L33.32 5.56 L33.32 23.43 M15.72 17.88 L26.28 17.88"/><path d="M8.68 24.92 L8.68 37.24 L12.82 34.16 L16.87 37.24 L21.01 34.16 L21.6 34.6 M15.72 25.36 L22.76 25.36"/></g><g data-part="mark"><path class="s ac" d="M30.5 30 H42.5 A2.5 2.5 0 0 1 45 32.5 V41.1 A2.5 2.5 0 0 1 42.5 43.6 H30.5 A2.5 2.5 0 0 1 28 41.1 V32.5 A2.5 2.5 0 0 1 30.5 30 Z"/><path d="M29.2 32.4 L36.5 38 L43.8 32.4"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M8.68 24.92 V5.56 l4.14 3.08 l4.05 -3.08 l4.14 3.08 l4.14 -3.08 l4.05 3.08 L33.32 5.56 v19.36"/><path class="b" d="M8.68 24.92 v12.32 l4.14 -3.08 l4.05 3.08 l4.14 -3.08 l4.14 3.08 l4.05 -3.08 L33.32 37.24 V24.92"/><path class="ko i" d="M15.72 17.88 h10.56"/><path class="ko i" d="M15.72 25.36 h7.04"/></g><path class="gap b" d="M30.5 30 H42.5 A2.5 2.5 0 0 1 45 32.5 V41.1 A2.5 2.5 0 0 1 42.5 43.6 H30.5 A2.5 2.5 0 0 1 28 41.1 V32.5 A2.5 2.5 0 0 1 30.5 30 Z"/><path class="gap i" d="M29.2 32.4 L36.5 38 L43.8 32.4"/><g data-part="mark"><path class="i" d="M30.5 30 H42.5 A2.5 2.5 0 0 1 45 32.5 V41.1 A2.5 2.5 0 0 1 42.5 43.6 H30.5 A2.5 2.5 0 0 1 28 41.1 V32.5 A2.5 2.5 0 0 1 30.5 30 Z"/><path class="i" d="M29.2 32.4 L36.5 38 L43.8 32.4"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M8.68 24.92 V5.56 l4.14 3.08 l4.05 -3.08 l4.14 3.08 l4.14 -3.08 l4.05 3.08 L33.32 5.56 v19.36" fill="#14B8A6" stroke="#14B8A6"/><path d="M8.68 24.92 v12.32 l4.14 -3.08 l4.05 3.08 l4.14 -3.08 l4.14 3.08 l4.05 -3.08 L33.32 37.24 V24.92" fill="#14B8A6" stroke="#14B8A6"/><path d="M15.72 17.88 h10.56" fill="none" stroke="#fff"/><path d="M15.72 25.36 h7.04" fill="none" stroke="#fff"/></g><path d="M30.5 30 H42.5 A2.5 2.5 0 0 1 45 32.5 V41.1 A2.5 2.5 0 0 1 42.5 43.6 H30.5 A2.5 2.5 0 0 1 28 41.1 V32.5 A2.5 2.5 0 0 1 30.5 30 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M29.2 32.4 L36.5 38 L43.8 32.4" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M30.5 30 H42.5 A2.5 2.5 0 0 1 45 32.5 V41.1 A2.5 2.5 0 0 1 42.5 43.6 H30.5 A2.5 2.5 0 0 1 28 41.1 V32.5 A2.5 2.5 0 0 1 30.5 30 Z" fill="none" stroke="#3F9BFF"/><path d="M29.2 32.4 L36.5 38 L43.8 32.4" fill="none" stroke="#3F9BFF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, 2.4], hold: 50, sfx: "rustle", part: "base"}, {part: "mark", verb: "slide", by: [0, -2.6], hold: 70, sfx: "rustle", delay: 150}],
};
