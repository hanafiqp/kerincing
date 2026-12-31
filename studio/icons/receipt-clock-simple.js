// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "receipt-clock-simple",
  label: "Receipt clock simple",
  group: "Card & cash",
  story: "Receipt feeds, hands tick",
  color: "#14B8A6",
  accent: "#B98CFF",
  body: "paper",
  size: 0.3,
  simple: "receipt-clock",
  line: `<g data-part="base"><path class="s n" d="M22.97 24.92 L8.68 24.92 L8.68 5.56 L12.82 8.64 L16.87 5.56 L21.01 8.64 L25.15 5.56 L29.2 8.64 L33.32 5.56 L33.32 19.46 L32.89 19.85 L31.51 20.1 L30.16 20.49 L28.85 20.99 L27.59 21.62 L25.63 22.9 L24.56 23.81 L23.58 24.82 Z"/><path class="s n" d="M22.97 24.92 L8.68 24.92 L8.68 37.24 L12.82 34.16 L16.87 37.24 L19.5 35.28 L19.7 34.84 L19.77 33.53 L20.04 31.8 L20.65 29.7 L21.55 27.7 L22.23 26.58 L23 25.51 Z"/><path d="M8.68 24.92 L8.68 5.56 L12.82 8.64 L16.87 5.56 L21.01 8.64 L25.15 5.56 L29.2 8.64 L33.32 5.56 L33.32 19.46 M15.72 17.88 L26.28 17.88"/><path d="M8.68 24.92 L8.68 37.24 L12.82 34.16 L16.87 37.24 L19.43 35.33 M15.72 25.36 L22.76 25.36"/></g><g data-part="mark"><path class="s ac" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><g data-part="hands"><path d="M35 30.8 V35.4 L38 37.4"/></g></g>`,
  glyph: `<g data-part="base"><path class="b" d="M8.68 24.92 V5.56 l4.14 3.08 l4.05 -3.08 l4.14 3.08 l4.14 -3.08 l4.05 3.08 L33.32 5.56 v19.36"/><path class="b" d="M8.68 24.92 v12.32 l4.14 -3.08 l4.05 3.08 l4.14 -3.08 l4.14 3.08 l4.05 -3.08 L33.32 37.24 V24.92"/><path class="ko i" d="M15.72 17.88 h10.56"/><path class="ko i" d="M15.72 25.36 h7.04"/></g><path class="gap b" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><path class="gap i" d="M35 30.8 V35.4 L38 37.4"/><g data-part="mark"><path class="i" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><g data-part="hands"><path class="i" d="M35 30.8 V35.4 L38 37.4"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M8.68 24.92 V5.56 l4.14 3.08 l4.05 -3.08 l4.14 3.08 l4.14 -3.08 l4.05 3.08 L33.32 5.56 v19.36" fill="#14B8A6" stroke="#14B8A6"/><path d="M8.68 24.92 v12.32 l4.14 -3.08 l4.05 3.08 l4.14 -3.08 l4.14 3.08 l4.05 -3.08 L33.32 37.24 V24.92" fill="#14B8A6" stroke="#14B8A6"/><path d="M15.72 17.88 h10.56" fill="none" stroke="#fff"/><path d="M15.72 25.36 h7.04" fill="none" stroke="#fff"/></g><path d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M35 30.8 V35.4 L38 37.4" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z" fill="none" stroke="#B98CFF"/><g data-part="hands"><path d="M35 30.8 V35.4 L38 37.4" fill="none" stroke="#B98CFF"/></g></g></g></svg>`,
  parts: {base: null, mark: null, hands: "mark"},
  motion: [{verb: "slide", by: [0, 2.4], hold: 50, sfx: "rustle", part: "base"}, {verb: "spin", part: "hands", pivot: [36.5, 36.5], style: "tick", step: 90, steps: 4, delay: 50}],
};
