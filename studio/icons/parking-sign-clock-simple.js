// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "parking-sign-clock-simple",
  label: "Parking sign clock simple",
  group: "Building actions",
  story: "Sign sways, hands tick",
  color: "#4A90FF",
  accent: "#B98CFF",
  body: "metal",
  size: 1.2,
  simple: "parking-sign-clock",
  line: `<g data-part="base"><path class="s n" d="M20.25 29.76 L11.76 29.76 L10.78 29.65 L9.85 29.32 L9.02 28.8 L8.32 28.1 L7.8 27.27 L7.47 26.34 L7.36 25.36 L7.36 8.64 L7.47 7.66 L7.61 7.19 L8.03 6.3 L8.65 5.53 L9.02 5.2 L9.85 4.68 L10.78 4.35 L11.27 4.27 L30.24 4.24 L30.73 4.27 L31.69 4.49 L32.58 4.91 L32.98 5.2 L33.68 5.9 L34.2 6.73 L34.53 7.66 L34.64 8.64 L34.64 19.46 L33.91 19.74 L31.72 20.06 L29.6 20.69 L28.24 21.27 L26.33 22.39 L24.61 23.77 L23.09 25.39 L21.83 27.21 L20.85 29.19 Z"/><path d="M20.5 29.76 L11.76 29.76 L11.02 29.7 L10.54 29.59 L9.85 29.32 L9.02 28.8 L8.32 28.1 L7.8 27.27 L7.47 26.34 L7.36 25.36 L7.37 8.39 L7.53 7.42 L7.91 6.51 L8.48 5.71 L9.21 5.05 L9.85 4.68 L10.31 4.49 L11.02 4.3 L11.76 4.24 L30.24 4.24 L30.73 4.27 L31.46 4.41 L32.37 4.79 L33.17 5.36 L33.83 6.09 L34.31 6.96 L34.58 7.9 L34.64 8.64 L34.64 19.37"/><path d="M17.92 23.6 V10.84 H21.88 A4.05 4.05 0 0 1 21.88 18.94 H17.92"/></g><g data-part="mark"><path class="s ac" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><g data-part="hands"><path d="M35 30.8 V35.4 L38 37.4"/></g></g>`,
  glyph: `<g data-part="base"><path class="b" d="M11.76 4.24 H30.24 A4.4 4.4 0 0 1 34.64 8.64 V25.36 A4.4 4.4 0 0 1 30.24 29.76 H11.76 A4.4 4.4 0 0 1 7.36 25.36 V8.64 A4.4 4.4 0 0 1 11.76 4.24 Z"/><path class="i" d="M21 29.76 V38.56"/><path class="ko i" d="M17.92 23.6 V10.84 H21.88 A4.05 4.05 0 0 1 21.88 18.94 H17.92"/></g><path class="gap b" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><path class="gap i" d="M35 30.8 V35.4 L38 37.4"/><g data-part="mark"><path class="i" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><g data-part="hands"><path class="i" d="M35 30.8 V35.4 L38 37.4"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M11.76 4.24 H30.24 A4.4 4.4 0 0 1 34.64 8.64 V25.36 A4.4 4.4 0 0 1 30.24 29.76 H11.76 A4.4 4.4 0 0 1 7.36 25.36 V8.64 A4.4 4.4 0 0 1 11.76 4.24 Z" fill="#4A90FF" stroke="#4A90FF"/><path d="M21 29.76 V38.56" fill="none" stroke="#4A90FF"/><path d="M17.92 23.6 V10.84 H21.88 A4.05 4.05 0 0 1 21.88 18.94 H17.92" fill="none" stroke="#fff"/></g><path d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M35 30.8 V35.4 L38 37.4" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z" fill="none" stroke="#B98CFF"/><g data-part="hands"><path d="M35 30.8 V35.4 L38 37.4" fill="none" stroke="#B98CFF"/></g></g></g></svg>`,
  parts: {base: null, mark: null, hands: "mark"},
  motion: [{verb: "ring", pivot: [24, 42], amp: 5, cycles: 1, tone: "none", sfx: "clink", part: "base"}, {verb: "spin", part: "hands", pivot: [36.5, 36.5], style: "tick", step: 90, steps: 4, delay: 50}],
};
