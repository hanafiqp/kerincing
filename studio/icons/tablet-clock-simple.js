// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "tablet-clock-simple",
  label: "Tablet clock simple",
  group: "Screens",
  story: "Tablet tilts, hands tick",
  color: "#14B8A6",
  accent: "#B98CFF",
  body: "glass",
  size: 0.8,
  simple: "tablet-clock",
  line: `<g data-part="base"><path class="s n" d="M19.77 38.56 L10.44 38.56 L9.46 38.45 L8.53 38.12 L7.7 37.6 L7 36.9 L6.48 36.07 L6.15 35.14 L6.04 34.16 L6.07 8.15 L6.29 7.19 L6.71 6.3 L7.33 5.53 L7.7 5.2 L8.53 4.68 L8.99 4.49 L9.46 4.35 L10.44 4.24 L32.05 4.27 L33.01 4.49 L33.47 4.68 L34.3 5.2 L35 5.9 L35.52 6.73 L35.85 7.66 L35.96 8.64 L35.96 19.44 L34.8 19.7 L32.53 19.9 L31.42 20.13 L29.25 20.82 L27.21 21.83 L26.25 22.45 L25.34 23.13 L23.69 24.7 L22.28 26.49 L21.69 27.46 L21.16 28.47 L20.35 30.6 L19.86 32.82 L19.74 33.96 L19.75 36.23 L19.88 37.36 Z"/><path d="M19.88 38.56 L10.44 38.56 L9.46 38.45 L8.53 38.12 L7.89 37.75 L7.51 37.44 L6.85 36.71 L6.37 35.84 L6.15 35.14 L6.04 34.16 L6.04 8.64 L6.15 7.66 L6.37 6.96 L6.71 6.3 L7.16 5.71 L7.7 5.2 L8.53 4.68 L9.46 4.35 L10.19 4.25 L31.56 4.24 L32.54 4.35 L33.47 4.68 L33.9 4.91 L34.49 5.36 L35.15 6.09 L35.63 6.96 L35.9 7.9 L35.96 8.64 L35.96 19.54"/></g><g data-part="mark"><path class="s ac" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><g data-part="hands"><path d="M35 30.8 V35.4 L38 37.4"/></g></g>`,
  glyph: `<g data-part="base"><path class="b" d="M10.44 4.24 H31.56 A4.4 4.4 0 0 1 35.96 8.64 V34.16 A4.4 4.4 0 0 1 31.56 38.56 H10.44 A4.4 4.4 0 0 1 6.04 34.16 V8.64 A4.4 4.4 0 0 1 10.44 4.24 Z"/><path class="ko i" d="M18.36 31.52 H23.64"/></g><path class="gap b" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><path class="gap i" d="M35 30.8 V35.4 L38 37.4"/><g data-part="mark"><path class="i" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><g data-part="hands"><path class="i" d="M35 30.8 V35.4 L38 37.4"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M10.44 4.24 H31.56 A4.4 4.4 0 0 1 35.96 8.64 V34.16 A4.4 4.4 0 0 1 31.56 38.56 H10.44 A4.4 4.4 0 0 1 6.04 34.16 V8.64 A4.4 4.4 0 0 1 10.44 4.24 Z" fill="#14B8A6" stroke="#14B8A6"/><path d="M18.36 31.52 H23.64" fill="none" stroke="#fff"/></g><path d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M35 30.8 V35.4 L38 37.4" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z" fill="none" stroke="#B98CFF"/><g data-part="hands"><path d="M35 30.8 V35.4 L38 37.4" fill="none" stroke="#B98CFF"/></g></g></g></svg>`,
  parts: {base: null, mark: null, hands: "mark"},
  motion: [{verb: "ring", pivot: [24, 42], amp: 5, cycles: 1, tone: "none", sfx: "click", part: "base"}, {verb: "spin", part: "hands", pivot: [36.5, 36.5], style: "tick", step: 90, steps: 4, delay: 50}],
};
