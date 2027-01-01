// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "save-clock-simple",
  label: "Save clock simple",
  group: "Lists & layers",
  story: "Shutter clicks, hands tick",
  color: "#E64980",
  accent: "#B98CFF",
  body: "plastic",
  size: 0.6,
  simple: "save-clock",
  line: `<path class="s n" d="M19.51 37.24 L9.56 37.24 L8.58 37.13 L7.65 36.8 L6.82 36.28 L6.12 35.58 L5.6 34.75 L5.27 33.82 L5.16 32.84 L5.16 9.96 L5.27 8.98 L5.41 8.51 L5.83 7.62 L6.45 6.85 L6.82 6.52 L7.65 6 L8.11 5.81 L9.07 5.59 L27.16 5.56 L36.84 15.24 L36.84 19.64 L33.46 19.78 L32.35 19.93 L31.25 20.17 L29.12 20.87 L27.12 21.88 L25.29 23.18 L24.45 23.92 L22.94 25.58 L21.7 27.44 L20.73 29.47 L20.37 30.53 L19.87 32.72 L19.74 33.83 L19.74 36.07 Z"/><g data-part="mark"><path class="s ac" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><g data-part="hands"><path d="M35 30.8 V35.4 L38 37.4"/></g></g><path d="M19.76 37.24 L9.56 37.24 L8.82 37.18 L7.88 36.91 L7.43 36.69 L6.82 36.28 L6.12 35.58 L5.83 35.18 L5.49 34.52 L5.27 33.82 L5.16 32.84 L5.17 9.71 L5.27 8.98 L5.49 8.28 L5.83 7.62 L6.45 6.85 L7.01 6.37 L7.65 6 L8.58 5.67 L9.31 5.57 L27.16 5.56 L36.84 15.24 L36.84 19.7 M13.08 37.24 L13.08 25.8 L22.48 25.8"/><g data-part="shutter"><path d="M13.96 5.56 V14.36 H24.52 V5.56"/></g>`,
  glyph: `<path class="b" d="M9.56 5.56 H27.16 L36.84 15.24 V32.84 A4.4 4.4 0 0 1 32.44 37.24 H9.56 A4.4 4.4 0 0 1 5.16 32.84 V9.96 A4.4 4.4 0 0 1 9.56 5.56 Z"/><path class="gap b" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><path class="gap i" d="M35 30.8 V35.4 L38 37.4"/><g data-part="shutter"><path class="ko i" d="M13.96 5.56 V14.36 H24.52 V5.56"/></g><g data-part="mark"><path class="i" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><g data-part="hands"><path class="i" d="M35 30.8 V35.4 L38 37.4"/></g></g><path class="ko i" d="M13.08 37.24 V25.8 H28.92 V37.24"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9.56 5.56 H27.16 L36.84 15.24 V32.84 A4.4 4.4 0 0 1 32.44 37.24 H9.56 A4.4 4.4 0 0 1 5.16 32.84 V9.96 A4.4 4.4 0 0 1 9.56 5.56 Z" fill="#E64980" stroke="#E64980"/><path d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M35 30.8 V35.4 L38 37.4" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="shutter"><path d="M13.96 5.56 V14.36 H24.52 V5.56" fill="none" stroke="#fff"/></g><g data-part="mark"><path d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z" fill="none" stroke="#B98CFF"/><g data-part="hands"><path d="M35 30.8 V35.4 L38 37.4" fill="none" stroke="#B98CFF"/></g></g><path d="M13.08 37.24 V25.8 H28.92 V37.24" fill="none" stroke="#fff"/></g></svg>`,
  parts: {mark: null, hands: "mark", shutter: null},
  motion: [{verb: "slide", by: [-3, 0], hold: 50, material: "switch", part: "shutter"}, {verb: "spin", part: "hands", pivot: [36.5, 36.5], style: "tick", step: 90, steps: 4, delay: 50}],
};
