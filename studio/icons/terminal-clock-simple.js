// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "terminal-clock-simple",
  label: "Terminal clock simple",
  group: "Device states",
  story: "Cursor blinks, hands tick",
  color: "#12B886",
  accent: "#B98CFF",
  body: "ui",
  size: 0.9,
  simple: "terminal-clock",
  line: `<g data-part="base"><path class="s n" d="M19.53 36.36 L7.75 36.33 L6.79 36.11 L5.9 35.69 L5.13 35.07 L4.51 34.3 L4.28 33.87 L3.95 32.94 L3.84 31.96 L3.87 10.35 L3.95 9.86 L4.28 8.93 L4.51 8.5 L5.13 7.73 L5.9 7.11 L6.79 6.69 L7.26 6.55 L8.24 6.44 L34.25 6.47 L35.21 6.69 L36.1 7.11 L36.87 7.73 L37.49 8.5 L37.91 9.39 L38.13 10.35 L38.16 19.68 L36.97 19.83 L34.69 19.7 L33.56 19.77 L31.31 20.15 L30.22 20.47 L28.11 21.34 L27.12 21.89 L25.26 23.2 L24.41 23.96 L22.89 25.65 L21.63 27.56 L21.12 28.57 L20.32 30.7 L20.04 31.81 L19.84 32.93 L19.7 35.2 Z"/><path d="M19.64 36.36 L8.24 36.36 L7.5 36.3 L6.56 36.03 L6.11 35.81 L5.5 35.4 L4.8 34.7 L4.28 33.87 L3.95 32.94 L3.84 31.96 L3.85 10.59 L3.95 9.86 L4.28 8.93 L4.65 8.29 L5.31 7.56 L5.9 7.11 L6.56 6.77 L7.26 6.55 L7.99 6.45 L33.76 6.44 L34.5 6.5 L35.21 6.69 L36.1 7.11 L36.5 7.4 L37.04 7.91 L37.61 8.71 L37.83 9.16 L38.05 9.86 L38.16 10.84 L38.16 19.78"/><path d="M11.32 15.68 L17.04 21.4 L11.32 27.12"/></g><g data-part="mark"><path class="s ac" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><g data-part="hands"><path d="M35 30.8 V35.4 L38 37.4"/></g></g>`,
  glyph: `<g data-part="base"><path class="b" d="M8.24 6.44 H33.76 A4.4 4.4 0 0 1 38.16 10.84 V31.96 A4.4 4.4 0 0 1 33.76 36.36 H8.24 A4.4 4.4 0 0 1 3.84 31.96 V10.84 A4.4 4.4 0 0 1 8.24 6.44 Z"/><path class="ko i" d="M11.32 15.68 L17.04 21.4 L11.32 27.12"/><path class="ko i" d="M22.76 27.56 H30.24"/></g><path class="gap b" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><path class="gap i" d="M35 30.8 V35.4 L38 37.4"/><g data-part="mark"><path class="i" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><g data-part="hands"><path class="i" d="M35 30.8 V35.4 L38 37.4"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M8.24 6.44 H33.76 A4.4 4.4 0 0 1 38.16 10.84 V31.96 A4.4 4.4 0 0 1 33.76 36.36 H8.24 A4.4 4.4 0 0 1 3.84 31.96 V10.84 A4.4 4.4 0 0 1 8.24 6.44 Z" fill="#12B886" stroke="#12B886"/><path d="M11.32 15.68 L17.04 21.4 L11.32 27.12" fill="none" stroke="#fff"/><path d="M22.76 27.56 H30.24" fill="none" stroke="#fff"/></g><path d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M35 30.8 V35.4 L38 37.4" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z" fill="none" stroke="#B98CFF"/><g data-part="hands"><path d="M35 30.8 V35.4 L38 37.4" fill="none" stroke="#B98CFF"/></g></g></g></svg>`,
  parts: {base: null, mark: null, hands: "mark"},
  motion: [{verb: "press", depth: 1.6, sfx: "typing", part: "base"}, {verb: "spin", part: "hands", pivot: [36.5, 36.5], style: "tick", step: 90, steps: 4, delay: 50}],
};
