// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "hospital-clock-simple",
  label: "Hospital clock simple",
  group: "Work & school",
  story: "Doors slide, hands tick",
  color: "#26C6A6",
  accent: "#B98CFF",
  body: "stone",
  size: 6,
  simple: "hospital-clock",
  line: `<g data-part="base"><path class="s n" d="M19.76 37.24 L6.92 37.24 L6.92 9.08 L7.04 8.17 L7.39 7.32 L7.95 6.59 L8.68 6.03 L9.09 5.83 L9.98 5.59 L31.56 5.56 L32.47 5.68 L32.91 5.83 L33.32 6.03 L34.05 6.59 L34.35 6.94 L34.81 7.73 L35.05 8.62 L35.08 9.08 L35.08 19.45 L34.03 19.73 L31.94 20.01 L30.91 20.26 L28.93 20.96 L27.98 21.41 L26.18 22.5 L25.34 23.14 L23.8 24.58 L22.47 26.21 L21.9 27.1 L21.39 28.02 L20.56 29.95 L20.24 30.96 L19.83 33.02 L19.7 35.13 L19.75 36.18 Z"/><path d="M6.92 37.24 L6.93 8.84 L7.05 8.13 L7.21 7.68 L7.43 7.25 L7.87 6.68 L8.22 6.35 L8.61 6.07 L9.04 5.85 L9.49 5.69 L9.96 5.59 L10.44 5.56 L31.56 5.56 L32.28 5.63 L32.74 5.76 L33.18 5.95 L33.59 6.2 L33.96 6.51 L34.44 7.05 L34.79 7.68 L34.95 8.13 L35.05 8.6 L35.08 9.08 L35.08 19.55 M3.4 37.24 L19.63 37.24 M17.48 37.24 L17.48 30.2 L20.15 30.2"/><path d="M21 12.16 V23.6 M15.28 17.88 H26.72"/></g><g data-part="mark"><path class="s ac" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><g data-part="hands"><path d="M35 30.8 V35.4 L38 37.4"/></g></g>`,
  glyph: `<g data-part="base"><path class="b" d="M6.92 37.24 V9.08 A3.52 3.52 0 0 1 10.44 5.56 H31.56 A3.52 3.52 0 0 1 35.08 9.08 V37.24"/><path class="i" d="M3.4 37.24 H38.6"/><path class="ko i" d="M17.48 37.24 V30.2 H24.52 V37.24"/><path class="ko i" d="M21 12.16 V23.6"/><path class="ko i" d="M15.28 17.88 H26.72"/></g><path class="gap b" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><path class="gap i" d="M35 30.8 V35.4 L38 37.4"/><g data-part="mark"><path class="i" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><g data-part="hands"><path class="i" d="M35 30.8 V35.4 L38 37.4"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M6.92 37.24 V9.08 A3.52 3.52 0 0 1 10.44 5.56 H31.56 A3.52 3.52 0 0 1 35.08 9.08 V37.24" fill="#26C6A6" stroke="#26C6A6"/><path d="M3.4 37.24 H38.6" fill="none" stroke="#26C6A6"/><path d="M17.48 37.24 V30.2 H24.52 V37.24" fill="none" stroke="#fff"/><path d="M21 12.16 V23.6" fill="none" stroke="#fff"/><path d="M15.28 17.88 H26.72" fill="none" stroke="#fff"/></g><path d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M35 30.8 V35.4 L38 37.4" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z" fill="none" stroke="#B98CFF"/><g data-part="hands"><path d="M35 30.8 V35.4 L38 37.4" fill="none" stroke="#B98CFF"/></g></g></g></svg>`,
  parts: {base: null, mark: null, hands: "mark"},
  motion: [{verb: "press", depth: 1.4, sfx: "beep", part: "base"}, {verb: "spin", part: "hands", pivot: [36.5, 36.5], style: "tick", step: 90, steps: 4, delay: 50}],
};
