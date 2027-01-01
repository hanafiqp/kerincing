// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "receipt-pound-simple",
  label: "Receipt pound simple",
  group: "Money actions",
  story: "Receipt feeds, pound chimes",
  color: "#14B8A6",
  accent: "#FF6FA5",
  body: "paper",
  size: 0.3,
  simple: "receipt-pound",
  line: `<g data-part="base"><path class="s n" d="M30.36 24.92 L8.68 24.92 L8.68 5.56 L12.82 8.64 L16.87 5.56 L21.01 8.64 L25.15 5.56 L29.2 8.64 L33.32 5.56 L33.27 23.36 L32.76 23.6 L32.66 23.73 L32.27 23.85 L32.17 23.99 L31.91 24.08 L31.82 24.22 L31.57 24.32 L31.48 24.46 L30.91 24.82 Z"/><path class="s n" d="M30.36 24.92 L8.68 24.92 L8.68 37.24 L12.82 34.16 L16.87 37.24 L21.01 34.16 L23.64 36.12 L24.36 34.08 L24.9 33.16 L25.61 32.34 L26.54 31.72 L27.25 31.06 L27.78 29.14 L28.46 27.74 L29.36 26.39 L30.1 25.57 Z"/><path d="M8.68 24.92 L8.68 5.56 L12.82 8.64 L16.87 5.56 L21.01 8.64 L25.15 5.56 L29.2 8.64 L33.32 5.56 L33.32 23.18 M15.72 17.88 L26.28 17.88"/><path d="M8.68 24.92 L8.68 37.24 L12.82 34.16 L16.87 37.24 L21.01 34.16 L23.57 36.07 M15.72 25.36 L22.76 25.36"/></g><g data-part="mark"><path class="liq" d="M42.2 31.8 C41.4 29.8 39.8 28.8 37.8 28.8 C35 28.8 33.4 30.8 33.4 33.4 V39.6 C33.4 42 32.4 43.6 30.2 44.4 H42.8 M30 37 H39.2"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M8.68 24.92 V5.56 l4.14 3.08 l4.05 -3.08 l4.14 3.08 l4.14 -3.08 l4.05 3.08 L33.32 5.56 v19.36"/><path class="b" d="M8.68 24.92 v12.32 l4.14 -3.08 l4.05 3.08 l4.14 -3.08 l4.14 3.08 l4.05 -3.08 L33.32 37.24 V24.92"/><path class="ko i" d="M15.72 17.88 h10.56"/><path class="ko i" d="M15.72 25.36 h7.04"/></g><path class="gap i" d="M42.2 31.8 C41.4 29.8 39.8 28.8 37.8 28.8 C35 28.8 33.4 30.8 33.4 33.4 V39.6 C33.4 42 32.4 43.6 30.2 44.4 H42.8"/><path class="gap i" d="M30 37 H39.2"/><g data-part="mark"><path class="i" d="M42.2 31.8 C41.4 29.8 39.8 28.8 37.8 28.8 C35 28.8 33.4 30.8 33.4 33.4 V39.6 C33.4 42 32.4 43.6 30.2 44.4 H42.8"/><path class="i" d="M30 37 H39.2"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M8.68 24.92 V5.56 l4.14 3.08 l4.05 -3.08 l4.14 3.08 l4.14 -3.08 l4.05 3.08 L33.32 5.56 v19.36" fill="#14B8A6" stroke="#14B8A6"/><path d="M8.68 24.92 v12.32 l4.14 -3.08 l4.05 3.08 l4.14 -3.08 l4.14 3.08 l4.05 -3.08 L33.32 37.24 V24.92" fill="#14B8A6" stroke="#14B8A6"/><path d="M15.72 17.88 h10.56" fill="none" stroke="#fff"/><path d="M15.72 25.36 h7.04" fill="none" stroke="#fff"/></g><path d="M42.2 31.8 C41.4 29.8 39.8 28.8 37.8 28.8 C35 28.8 33.4 30.8 33.4 33.4 V39.6 C33.4 42 32.4 43.6 30.2 44.4 H42.8" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M30 37 H39.2" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M42.2 31.8 C41.4 29.8 39.8 28.8 37.8 28.8 C35 28.8 33.4 30.8 33.4 33.4 V39.6 C33.4 42 32.4 43.6 30.2 44.4 H42.8" fill="none" stroke="#FF6FA5"/><path d="M30 37 H39.2" fill="none" stroke="#FF6FA5"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, 2.4], hold: 50, sfx: "rustle", part: "base"}, {part: "mark", verb: "ring", pivot: [36.5, 36.5], amp: 10, cycles: 2, tone: "none", sfx: "coin", delay: 150}],
};
