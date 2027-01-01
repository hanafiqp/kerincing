// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "megaphone-clock-simple",
  label: "Megaphone clock simple",
  group: "Calls & robots",
  story: "Horn squawks, hands tick",
  color: "#FF5A5F",
  accent: "#B98CFF",
  body: "plastic",
  size: 0.9,
  simple: "megaphone-clock",
  line: `<g data-part="base"><path class="s n" d="M20.56 28.39 L14.84 25.36 L8.19 25.34 L7.24 25.16 L5.9 24.57 L4.78 23.64 L4.19 22.86 L3.76 21.99 L3.49 21.05 L3.4 20.08 L3.49 19.11 L3.76 18.17 L4.19 17.3 L4.78 16.52 L5.5 15.87 L6.77 15.16 L7.71 14.89 L8.68 14.8 L14.84 14.8 L29.8 6.88 L29.8 20.33 L29.43 20.75 L27.65 21.58 L26.4 22.35 L24.49 23.88 L22.85 25.7 L22.02 26.91 L21.3 28.19 Z"/><path d="M20.78 28.5 L14.84 25.36 L8.19 25.34 L7.45 25.22 L6.75 24.99 L6.08 24.67 L5.46 24.26 L4.73 23.59 L4.42 23.2 L4.03 22.58 L3.81 22.13 L3.57 21.43 L3.47 20.94 L3.4 20.2 L3.41 19.71 L3.52 18.97 L3.81 18.03 L4.28 17.16 L4.73 16.57 L5.08 16.22 L5.66 15.75 L6.52 15.26 L7.21 15.01 L7.94 14.85 L8.68 14.8 L14.84 14.8 L29.8 6.88 L29.8 20.33"/><path d="M9.56 25.36 L12.02 36.8 H19.68 L17.48 26.68"/><path d="M35.96 15.24 L36.67 16.26 L37.22 17.3 L37.58 18.36 L37.72 19.01 L37.79 19.65"/></g><g data-part="mark"><path class="s ac" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><g data-part="hands"><path d="M35 30.8 V35.4 L38 37.4"/></g></g>`,
  glyph: `<g data-part="base"><path class="b" d="M8.68 14.8 H14.84 L29.8 6.88 V33.28 L14.84 25.36 H8.68 A5.28 5.28 0 0 1 8.68 14.8 Z"/><path class="i" d="M9.56 25.36 L12.02 36.8 H19.68 L17.48 26.68"/><path class="i" d="M35.96 15.24 C38.42 18.32 38.42 21.84 35.96 24.92"/></g><path class="gap b" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><path class="gap i" d="M35 30.8 V35.4 L38 37.4"/><g data-part="mark"><path class="i" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><g data-part="hands"><path class="i" d="M35 30.8 V35.4 L38 37.4"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M8.68 14.8 H14.84 L29.8 6.88 V33.28 L14.84 25.36 H8.68 A5.28 5.28 0 0 1 8.68 14.8 Z" fill="#FF5A5F" stroke="#FF5A5F"/><path d="M9.56 25.36 L12.02 36.8 H19.68 L17.48 26.68" fill="none" stroke="#FF5A5F"/><path d="M35.96 15.24 C38.42 18.32 38.42 21.84 35.96 24.92" fill="none" stroke="#FF5A5F"/></g><path d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M35 30.8 V35.4 L38 37.4" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z" fill="none" stroke="#B98CFF"/><g data-part="hands"><path d="M35 30.8 V35.4 L38 37.4" fill="none" stroke="#B98CFF"/></g></g></g></svg>`,
  parts: {base: null, mark: null, hands: "mark"},
  motion: [{verb: "ring", pivot: [14, 32], amp: 6, cycles: 1, tone: "none", sfx: "brass", part: "base"}, {verb: "spin", part: "hands", pivot: [36.5, 36.5], style: "tick", step: 90, steps: 4, delay: 50}],
};
