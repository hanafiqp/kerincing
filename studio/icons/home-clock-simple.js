// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "home-clock-simple",
  label: "Home clock simple",
  group: "Home actions",
  story: "Door knocks, hands tick",
  color: "#FF8A3D",
  accent: "#B98CFF",
  body: "wood",
  size: 2.4,
  simple: "home-clock",
  line: `<g data-part="base"><path class="s n" d="M32.44 19.52 L32.44 16.56 L9.56 16.56 L9.59 33.32 L9.82 34.24 L10.01 34.68 L10.56 35.47 L11.27 36.1 L11.68 36.35 L12.57 36.68 L13.04 36.77 L19.5 36.8 L19.72 35.84 L19.73 33.97 L19.83 33.05 L20.17 31.22 L20.74 29.44 L21.11 28.59 L21.99 26.95 L22.5 26.17 L23.67 24.72 L24.32 24.05 L25.73 22.83 L26.49 22.29 L27.27 21.79 L28.94 20.95 L30.69 20.32 L31.59 20.08 Z"/><path d="M5.16 20.08 L21 6.44 L36.27 19.59 M9.56 16.56 L9.56 32.84 L9.59 33.34 L9.68 33.82 L9.94 34.53 L10.32 35.17 L10.63 35.55 L11 35.89 L11.61 36.31 L12.06 36.52 L12.54 36.68 L13.02 36.77 L13.52 36.8 L19.5 36.8 M32.44 19.77 L32.44 16.56"/><path d="M17.04 36.8 L17.04 27.56 L17.1 27.07 L17.26 26.61 L17.52 26.19 L17.87 25.84 L18.29 25.58 L18.75 25.42 L19.24 25.36 L22.76 25.36"/></g><g data-part="mark"><path class="s ac" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><g data-part="hands"><path d="M35 30.8 V35.4 L38 37.4"/></g></g>`,
  glyph: `<g data-part="base"><path class="b" d="M9.56 16.56 V32.84 a3.96 3.96 0 0 0 3.96 3.96 h14.96 A3.96 3.96 0 0 0 32.44 32.84 V16.56"/><path class="i" d="M5.16 20.08 L21 6.44 l15.84 13.64"/><path class="ko i" d="M17.04 36.8 V27.56 a2.2 2.2 0 0 1 2.2 -2.2 h3.52 a2.2 2.2 0 0 1 2.2 2.2 v9.24"/></g><path class="gap b" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><path class="gap i" d="M35 30.8 V35.4 L38 37.4"/><g data-part="mark"><path class="i" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><g data-part="hands"><path class="i" d="M35 30.8 V35.4 L38 37.4"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M9.56 16.56 V32.84 a3.96 3.96 0 0 0 3.96 3.96 h14.96 A3.96 3.96 0 0 0 32.44 32.84 V16.56" fill="#FF8A3D" stroke="#FF8A3D"/><path d="M5.16 20.08 L21 6.44 l15.84 13.64" fill="none" stroke="#FF8A3D"/><path d="M17.04 36.8 V27.56 a2.2 2.2 0 0 1 2.2 -2.2 h3.52 a2.2 2.2 0 0 1 2.2 2.2 v9.24" fill="none" stroke="#fff"/></g><path d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M35 30.8 V35.4 L38 37.4" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z" fill="none" stroke="#B98CFF"/><g data-part="hands"><path d="M35 30.8 V35.4 L38 37.4" fill="none" stroke="#B98CFF"/></g></g></g></svg>`,
  parts: {base: null, mark: null, hands: "mark"},
  motion: [{verb: "ring", pivot: [24, 42], amp: 3, cycles: 1, tone: "none", sfx: "chop", part: "base"}, {verb: "spin", part: "hands", pivot: [36.5, 36.5], style: "tick", step: 90, steps: 4, delay: 50}],
};
