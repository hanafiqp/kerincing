// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "laptop-clock-simple",
  label: "Laptop clock simple",
  group: "Screens",
  story: "Laptop hops, hands tick",
  color: "#5B6CFF",
  accent: "#B98CFF",
  body: "metal",
  size: 1.2,
  simple: "laptop-clock",
  line: `<g data-part="base"><path class="s n" d="M21.25 27.56 L10.42 27.53 L9.97 27.44 L9.12 27.09 L8.39 26.53 L7.83 25.8 L7.48 24.95 L7.36 24.04 L7.39 10.82 L7.48 10.37 L7.83 9.52 L8.39 8.79 L9.12 8.23 L9.97 7.88 L10.88 7.76 L31.12 7.76 L32.03 7.88 L32.88 8.23 L33.61 8.79 L33.91 9.14 L34.37 9.93 L34.61 10.82 L34.64 19.13 L34.01 19.73 L32.09 19.98 L30.23 20.46 L28.43 21.18 L26.75 22.12 L25.19 23.26 L24.24 24.13 L22.95 25.57 L21.86 27.16 Z"/><path d="M21.37 27.56 L10.88 27.56 L10.4 27.53 L9.93 27.43 L9.48 27.27 L8.85 26.92 L8.31 26.44 L7.87 25.87 L7.65 25.44 L7.49 24.99 L7.39 24.52 L7.36 24.04 L7.37 11.04 L7.43 10.56 L7.56 10.1 L7.87 9.45 L8.15 9.06 L8.48 8.71 L9.05 8.27 L9.48 8.05 L9.93 7.89 L10.4 7.79 L10.88 7.76 L31.12 7.76 L31.84 7.83 L32.52 8.05 L33.15 8.4 L33.52 8.71 L33.85 9.06 L34.13 9.45 L34.35 9.88 L34.57 10.56 L34.64 11.28 L34.64 19.38"/><path d="M3.84 34.6 L19.51 34.6"/></g><g data-part="mark"><path class="s ac" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><g data-part="hands"><path d="M35 30.8 V35.4 L38 37.4"/></g></g>`,
  glyph: `<g data-part="base"><path class="b" d="M10.88 7.76 H31.12 A3.52 3.52 0 0 1 34.64 11.28 V24.04 A3.52 3.52 0 0 1 31.12 27.56 H10.88 A3.52 3.52 0 0 1 7.36 24.04 V11.28 A3.52 3.52 0 0 1 10.88 7.76 Z"/><path class="i" d="M3.84 34.6 H38.16"/></g><path class="gap b" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><path class="gap i" d="M35 30.8 V35.4 L38 37.4"/><g data-part="mark"><path class="i" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><g data-part="hands"><path class="i" d="M35 30.8 V35.4 L38 37.4"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M10.88 7.76 H31.12 A3.52 3.52 0 0 1 34.64 11.28 V24.04 A3.52 3.52 0 0 1 31.12 27.56 H10.88 A3.52 3.52 0 0 1 7.36 24.04 V11.28 A3.52 3.52 0 0 1 10.88 7.76 Z" fill="#5B6CFF" stroke="#5B6CFF"/><path d="M3.84 34.6 H38.16" fill="none" stroke="#5B6CFF"/></g><path d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M35 30.8 V35.4 L38 37.4" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z" fill="none" stroke="#B98CFF"/><g data-part="hands"><path d="M35 30.8 V35.4 L38 37.4" fill="none" stroke="#B98CFF"/></g></g></g></svg>`,
  parts: {base: null, mark: null, hands: "mark"},
  motion: [{verb: "slide", by: [0, -2.4], hold: 50, sfx: "typing", part: "base"}, {verb: "spin", part: "hands", pivot: [36.5, 36.5], style: "tick", step: 90, steps: 4, delay: 50}],
};
