// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "star-clock-simple",
  label: "Star clock simple",
  group: "Goals & flags",
  story: "Star twinkles, hands tick",
  color: "#FFB931",
  accent: "#B98CFF",
  body: "glass",
  size: 0.6,
  simple: "star-clock",
  line: `<g data-part="star"><path class="s n" d="M19.73 31.6 L10.4 37.31 L13.3 25.22 L3.84 17.15 L16.24 16.17 L21 4.68 L25.76 16.17 L38.16 17.15 L35.51 19.41 L34.65 19.7 L32.13 19.97 L29.68 20.65 L27.38 21.73 L25.96 22.65 L24.05 24.32 L22.43 26.28 L21.16 28.47 L20.27 30.85 Z"/><path d="M19.94 31.47 L10.4 37.31 L13.3 25.22 L3.84 17.15 L16.24 16.17 L21 4.68 L25.76 16.17 L38.16 17.15 L35.32 19.57"/></g><g data-part="mark"><path class="s ac" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><g data-part="hands"><path d="M35 30.8 V35.4 L38 37.4"/></g></g>`,
  glyph: `<g data-part="star"><path class="b" d="M21 4.68 L25.76 16.17 L38.16 17.15 L28.7 25.22 L31.6 37.31 L21 30.82 L10.4 37.31 L13.3 25.22 L3.84 17.15 L16.24 16.17 Z"/></g><path class="gap b" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><path class="gap i" d="M35 30.8 V35.4 L38 37.4"/><g data-part="mark"><path class="i" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><g data-part="hands"><path class="i" d="M35 30.8 V35.4 L38 37.4"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="star"><path d="M21 4.68 L25.76 16.17 L38.16 17.15 L28.7 25.22 L31.6 37.31 L21 30.82 L10.4 37.31 L13.3 25.22 L3.84 17.15 L16.24 16.17 Z" fill="#FFB931" stroke="#FFB931"/></g><path d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M35 30.8 V35.4 L38 37.4" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z" fill="none" stroke="#B98CFF"/><g data-part="hands"><path d="M35 30.8 V35.4 L38 37.4" fill="none" stroke="#B98CFF"/></g></g></g></svg>`,
  parts: {star: null, mark: null, hands: "mark"},
  motion: [{verb: "ring", part: "star", pivot: [24, 25.6], amp: 10, cycles: 2, tone: "none", sfx: "sparkle"}, {verb: "spin", part: "hands", pivot: [36.7, 36.9], style: "tick", step: 90, steps: 4, delay: 50}],
};
