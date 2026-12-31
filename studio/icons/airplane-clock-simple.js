// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "airplane-clock-simple",
  label: "Airplane clock simple",
  group: "Flights & bags",
  story: "Plane banks, hands tick",
  color: "#5B8CFF",
  accent: "#B98CFF",
  body: "metal",
  size: 6,
  simple: "airplane-clock",
  line: `<g data-part="base"><path class="s n" d="M21.71 26.81 L20.96 25.52 L16.04 30.45 L16.56 35.38 L14.24 37.7 L10.47 31.03 L3.8 27.26 L6.12 24.94 L11.05 25.46 L15.98 20.54 L4.84 14.04 L7.74 11.14 L21.78 14.74 L26.41 10.1 L27.21 9.41 L28.05 8.87 L29.34 8.37 L30.6 8.28 L31.37 8.45 L31.73 8.62 L32.39 9.11 L32.88 9.77 L33.05 10.13 L33.22 10.9 L33.13 12.16 L32.63 13.45 L32.09 14.29 L31.4 15.09 L26.76 19.72 L27.26 21.66 L27.06 21.92 L25.57 22.95 L24.22 24.14 L23.2 25.26 L22.14 26.71 Z"/><path d="M21.09 25.73 L20.96 25.52 L16.04 30.45 L16.56 35.38 L14.24 37.7 L10.47 31.03 L3.8 27.26 L6.12 24.94 L11.05 25.46 L15.98 20.54 L4.84 14.04 L7.74 11.14 L21.78 14.74 L26.41 10.1 L27 9.57 L27.62 9.12 L28.69 8.57 L29.34 8.37 L29.77 8.29 L30.39 8.26 L30.8 8.3 L31.56 8.53 L32.07 8.84 L32.53 9.26 L32.88 9.77 L33.11 10.32 L33.22 10.9 L33.23 11.52 L33.13 12.16 L32.93 12.81 L32.38 13.88 L31.76 14.7 L26.76 19.72 L26.95 20.45"/></g><g data-part="mark"><path class="s ac" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><g data-part="hands"><path d="M35 30.8 V35.4 L38 37.4"/></g></g>`,
  glyph: `<g data-part="base"><path class="b" d="M32.39 9.11 C33.89 10.62 33.31 13.17 31.4 15.09 L26.76 19.72 L30.36 33.76 L27.46 36.66 L20.96 25.52 L16.04 30.45 L16.56 35.38 L14.24 37.7 L10.47 31.03 L3.8 27.26 L6.12 24.94 L11.05 25.46 L15.98 20.54 L4.84 14.04 L7.74 11.14 L21.78 14.74 L26.41 10.1 C28.33 8.19 30.88 7.61 32.39 9.11 Z"/></g><path class="gap b" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><path class="gap i" d="M35 30.8 V35.4 L38 37.4"/><g data-part="mark"><path class="i" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><g data-part="hands"><path class="i" d="M35 30.8 V35.4 L38 37.4"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M32.39 9.11 C33.89 10.62 33.31 13.17 31.4 15.09 L26.76 19.72 L30.36 33.76 L27.46 36.66 L20.96 25.52 L16.04 30.45 L16.56 35.38 L14.24 37.7 L10.47 31.03 L3.8 27.26 L6.12 24.94 L11.05 25.46 L15.98 20.54 L4.84 14.04 L7.74 11.14 L21.78 14.74 L26.41 10.1 C28.33 8.19 30.88 7.61 32.39 9.11 Z" fill="#5B8CFF" stroke="#5B8CFF"/></g><path d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M35 30.8 V35.4 L38 37.4" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z" fill="none" stroke="#B98CFF"/><g data-part="hands"><path d="M35 30.8 V35.4 L38 37.4" fill="none" stroke="#B98CFF"/></g></g></g></svg>`,
  parts: {base: null, mark: null, hands: "mark"},
  motion: [{verb: "ring", part: "base", pivot: [20, 21], amp: 7, cycles: 1, tone: "none", sfx: "jet"}, {verb: "spin", part: "hands", pivot: [35, 35.4], style: "tick", step: 90, steps: 4, delay: 50}],
};
