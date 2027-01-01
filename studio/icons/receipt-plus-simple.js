// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "receipt-plus-simple",
  label: "Receipt plus simple",
  group: "Money actions",
  story: "Receipt feeds, plus spins in",
  color: "#14B8A6",
  accent: "#5B7CFF",
  body: "paper",
  size: 0.3,
  simple: "receipt-plus",
  line: `<g data-part="base"><path class="s n" d="M31.84 24.92 L8.68 24.92 L8.68 5.56 L12.82 8.64 L16.87 5.56 L21.01 8.64 L25.15 5.56 L29.2 8.64 L33.32 5.56 L33.32 23.93 L33.16 24.14 L32.9 24.22 L32.86 24.33 L32.66 24.39 L32.63 24.51 L32.43 24.57 L32.4 24.69 L32.21 24.76 L32.12 24.9 Z"/><path class="s n" d="M31.84 24.92 L8.68 24.92 L8.68 37.24 L12.82 34.16 L16.87 37.24 L21.01 34.16 L22.89 35.56 L23.29 34.99 L23.47 34.42 L23.99 33.33 L25.09 31.91 L25.58 31.53 L27.1 30.59 L27.71 30.4 L28.9 30.15 L30.14 30.14 L30.15 28.9 L30.4 27.71 L30.59 27.1 L31.53 25.58 Z"/><path d="M8.68 24.92 L8.68 5.56 L12.82 8.64 L16.87 5.56 L21.01 8.64 L25.15 5.56 L29.2 8.64 L33.32 5.56 L33.32 23.93 M15.72 17.88 L26.28 17.88"/><path d="M8.68 24.92 L8.68 37.24 L12.82 34.16 L16.87 37.24 L21.01 34.16 L22.98 35.63 M15.72 25.36 L22.76 25.36"/></g><g data-part="mark"><path class="liq" d="M36.5 29.5 V43.5 M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M8.68 24.92 V5.56 l4.14 3.08 l4.05 -3.08 l4.14 3.08 l4.14 -3.08 l4.05 3.08 L33.32 5.56 v19.36"/><path class="b" d="M8.68 24.92 v12.32 l4.14 -3.08 l4.05 3.08 l4.14 -3.08 l4.14 3.08 l4.05 -3.08 L33.32 37.24 V24.92"/><path class="ko i" d="M15.72 17.88 h10.56"/><path class="ko i" d="M15.72 25.36 h7.04"/></g><path class="gap i" d="M36.5 29.5 V43.5"/><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M36.5 29.5 V43.5"/><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M8.68 24.92 V5.56 l4.14 3.08 l4.05 -3.08 l4.14 3.08 l4.14 -3.08 l4.05 3.08 L33.32 5.56 v19.36" fill="#14B8A6" stroke="#14B8A6"/><path d="M8.68 24.92 v12.32 l4.14 -3.08 l4.05 3.08 l4.14 -3.08 l4.14 3.08 l4.05 -3.08 L33.32 37.24 V24.92" fill="#14B8A6" stroke="#14B8A6"/><path d="M15.72 17.88 h10.56" fill="none" stroke="#fff"/><path d="M15.72 25.36 h7.04" fill="none" stroke="#fff"/></g><path d="M36.5 29.5 V43.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 29.5 V43.5" fill="none" stroke="#5B7CFF"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, 2.4], hold: 50, sfx: "rustle", part: "base"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 520, sfx: "add", delay: 150}],
};
