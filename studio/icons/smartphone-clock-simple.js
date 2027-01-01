// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "smartphone-clock-simple",
  label: "Smartphone clock simple",
  group: "Screens",
  story: "Phone buzzes, hands tick",
  color: "#0EA5E9",
  accent: "#B98CFF",
  body: "glass",
  size: 0.5,
  simple: "smartphone-clock",
  line: `<g data-part="base"><path class="s n" d="M19.56 38.56 L15.23 38.54 L13.81 38.2 L12.94 37.77 L11.82 36.84 L10.99 35.63 L10.64 34.72 L10.44 33.28 L10.44 9.52 L10.64 8.08 L10.99 7.17 L11.51 6.34 L12.54 5.31 L13.37 4.79 L14.28 4.44 L15.72 4.24 L26.28 4.24 L27.72 4.44 L28.63 4.79 L29.84 5.62 L30.77 6.74 L31.36 8.08 L31.56 9.52 L31.56 19.91 L30.67 20.33 L28.86 20.99 L27.15 21.87 L26.34 22.39 L25.56 22.96 L24.13 24.24 L22.86 25.69 L22.3 26.47 L21.79 27.28 L20.92 29 L20.28 30.82 L20.05 31.75 L19.76 33.65 L19.7 34.62 L19.78 36.54 L19.9 37.49 Z"/><path d="M19.89 38.56 L15.23 38.54 L14.51 38.42 L13.59 38.11 L13.15 37.89 L12.54 37.49 L12.16 37.18 L11.66 36.65 L11.11 35.85 L10.8 35.19 L10.64 34.72 L10.49 34.01 L10.44 33.28 L10.44 9.52 L10.49 8.79 L10.64 8.08 L10.89 7.39 L11.23 6.74 L11.51 6.34 L11.99 5.79 L12.35 5.46 L12.94 5.03 L13.37 4.79 L14.04 4.51 L14.51 4.38 L15.23 4.26 L26.52 4.25 L27.01 4.29 L27.72 4.44 L28.41 4.69 L29.06 5.03 L29.46 5.31 L30.01 5.79 L30.64 6.54 L31.01 7.17 L31.2 7.61 L31.47 8.55 L31.56 9.52 L31.56 19.91"/></g><g data-part="mark"><path class="s ac" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><g data-part="hands"><path d="M35 30.8 V35.4 L38 37.4"/></g></g>`,
  glyph: `<g data-part="base"><path class="b" d="M15.72 4.24 H26.28 A5.28 5.28 0 0 1 31.56 9.52 V33.28 A5.28 5.28 0 0 1 26.28 38.56 H15.72 A5.28 5.28 0 0 1 10.44 33.28 V9.52 A5.28 5.28 0 0 1 15.72 4.24 Z"/><path class="ko i" d="M18.8 31.96 h4.4"/></g><path class="gap b" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><path class="gap i" d="M35 30.8 V35.4 L38 37.4"/><g data-part="mark"><path class="i" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><g data-part="hands"><path class="i" d="M35 30.8 V35.4 L38 37.4"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M15.72 4.24 H26.28 A5.28 5.28 0 0 1 31.56 9.52 V33.28 A5.28 5.28 0 0 1 26.28 38.56 H15.72 A5.28 5.28 0 0 1 10.44 33.28 V9.52 A5.28 5.28 0 0 1 15.72 4.24 Z" fill="#0EA5E9" stroke="#0EA5E9"/><path d="M18.8 31.96 h4.4" fill="none" stroke="#fff"/></g><path d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M35 30.8 V35.4 L38 37.4" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z" fill="none" stroke="#B98CFF"/><g data-part="hands"><path d="M35 30.8 V35.4 L38 37.4" fill="none" stroke="#B98CFF"/></g></g></g></svg>`,
  parts: {base: null, mark: null, hands: "mark"},
  motion: [{verb: "ring", pivot: [24, 42], amp: 5, cycles: 3, tone: "none", sfx: "vibrate", part: "base"}, {verb: "spin", part: "hands", pivot: [36.5, 36.5], style: "tick", step: 90, steps: 4, delay: 50}],
};
