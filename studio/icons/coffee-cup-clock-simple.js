// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "coffee-cup-clock-simple",
  label: "Coffee cup clock simple",
  group: "Everyday actions",
  story: "Cup clinks, hands tick",
  color: "#F26B3A",
  accent: "#B98CFF",
  body: "ceramic",
  size: 0.4,
  simple: "coffee-cup-clock",
  line: `<g data-part="base"><path class="s n" d="M19.56 36.36 L15.23 36.35 L13.76 36.14 L12.81 35.87 L11.46 35.26 L10.23 34.44 L9.16 33.42 L8.27 32.24 L7.79 31.38 L7.41 30.47 L7.14 29.52 L6.93 28.05 L6.92 16.12 L29.8 16.12 L29.8 20.1 L29.2 20.84 L27.74 21.53 L26.36 22.38 L24.47 23.9 L22.85 25.7 L21.53 27.74 L20.55 29.96 L20.1 31.52 L19.82 33.11 L19.71 35.53 Z"/><path d="M19.56 36.36 L14.98 36.33 L13.76 36.14 L12.81 35.87 L12.13 35.59 L11.46 35.26 L10.83 34.88 L10.23 34.44 L9.67 33.95 L9.16 33.42 L8.69 32.85 L8.27 32.24 L7.79 31.38 L7.41 30.47 L7.14 29.52 L6.95 28.3 L6.92 16.12 L29.8 16.12 L29.8 20.35"/><path d="M29.8 19.64 L32 19.64 L32.74 19.7"/><path d="M13.96 5.56 v4.4"/><path d="M22.76 5.56 v4.4"/></g><g data-part="mark"><path class="s ac" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><g data-part="hands"><path d="M35 30.8 V35.4 L38 37.4"/></g></g>`,
  glyph: `<g data-part="base"><path class="b" d="M6.92 16.12 h22.88 v11.44 a8.8 8.8 0 0 1 -8.8 8.8 h-5.28 A8.8 8.8 0 0 1 6.92 27.56 Z"/><path class="i" d="M29.8 19.64 h2.2 a4.84 4.84 0 0 1 0 9.68 h-2.38"/><path class="i" d="M13.96 5.56 v4.4"/><path class="i" d="M22.76 5.56 v4.4"/></g><path class="gap b" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><path class="gap i" d="M35 30.8 V35.4 L38 37.4"/><g data-part="mark"><path class="i" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><g data-part="hands"><path class="i" d="M35 30.8 V35.4 L38 37.4"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M6.92 16.12 h22.88 v11.44 a8.8 8.8 0 0 1 -8.8 8.8 h-5.28 A8.8 8.8 0 0 1 6.92 27.56 Z" fill="#F26B3A" stroke="#F26B3A"/><path d="M29.8 19.64 h2.2 a4.84 4.84 0 0 1 0 9.68 h-2.38" fill="none" stroke="#F26B3A"/><path d="M13.96 5.56 v4.4" fill="none" stroke="#F26B3A"/><path d="M22.76 5.56 v4.4" fill="none" stroke="#F26B3A"/></g><path d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M35 30.8 V35.4 L38 37.4" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z" fill="none" stroke="#B98CFF"/><g data-part="hands"><path d="M35 30.8 V35.4 L38 37.4" fill="none" stroke="#B98CFF"/></g></g></g></svg>`,
  parts: {base: null, mark: null, hands: "mark"},
  motion: [{verb: "slide", by: [0, -2.4], hold: 50, sfx: "clink", part: "base"}, {verb: "spin", part: "hands", pivot: [36.5, 36.5], style: "tick", step: 90, steps: 4, delay: 50}],
};
