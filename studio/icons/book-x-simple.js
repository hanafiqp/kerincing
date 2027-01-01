// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "book-x-simple",
  label: "Book x simple",
  group: "Basic documents",
  story: "Cover lifts, x shakes no",
  color: "#7C5CFF",
  accent: "#FF5263",
  body: "paper",
  size: 1.1,
  simple: "book-x",
  line: `<g data-part="cover"><path class="s n" d="M25.87 28 L12.64 28 L11.24 28.21 L9.95 28.82 L8.9 29.77 L8.17 30.99 L7.89 31.9 L7.8 32.84 L7.82 9.49 L8.17 8.11 L8.9 6.89 L9.95 5.94 L11.24 5.33 L12.64 5.12 L31.56 5.12 L32.46 5.28 L32.88 5.47 L33.26 5.74 L33.85 6.44 L34.04 6.86 L34.2 7.76 L34.2 25.53 L33.9 25.61 L32.82 25.31 L31.67 25.11 L30.92 25.13 L29.5 25.48 L28.79 25.72 L27.52 26.49 L26.47 27.54 L26.31 27.88 Z"/><path d="M7.8 32.84 L7.8 9.96 L7.86 9.23 L8.02 8.51 L8.29 7.83 L8.67 7.2 L9.13 6.63 L9.68 6.13 L10.08 5.85 L10.73 5.51 L11.43 5.27 L11.91 5.18 L12.64 5.12 L31.56 5.12 L32.05 5.16 L32.51 5.3 L32.95 5.52 L33.34 5.81 L33.8 6.37 L34.02 6.81 L34.16 7.27 L34.2 7.76 L34.2 25.5 M26.02 28 L12.64 28 L11.91 28.06 L11.43 28.15 L10.51 28.49 L9.88 28.87 L9.31 29.33 L8.81 29.88 L8.29 30.71 L8.02 31.39 L7.86 32.11 L7.8 32.84 M7.8 32.84 L7.86 33.57 L8.02 34.29 L8.41 35.19 L8.81 35.8 L9.31 36.35 L9.88 36.81 L10.51 37.19 L11.43 37.53 L11.91 37.62 L12.64 37.68 L26.77 37.68"/></g><g data-part="mark"><path class="liq" d="M31.5 31.5 L42 42 M42 31.5 L31.5 42"/></g>`,
  glyph: `<g data-part="cover"><path class="b" d="M7.8 32.84 V9.96 A4.84 4.84 0 0 1 12.64 5.12 H31.56 A2.64 2.64 0 0 1 34.2 7.76 V28 H12.64 A4.84 4.84 0 0 0 7.8 32.84"/><path class="i" d="M7.8 32.84 A4.84 4.84 0 0 0 12.64 37.68 H34.2 V28"/></g><path class="gap i" d="M31.5 31.5 L42 42"/><path class="gap i" d="M42 31.5 L31.5 42"/><g data-part="mark"><path class="i" d="M31.5 31.5 L42 42"/><path class="i" d="M42 31.5 L31.5 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="cover"><path d="M7.8 32.84 V9.96 A4.84 4.84 0 0 1 12.64 5.12 H31.56 A2.64 2.64 0 0 1 34.2 7.76 V28 H12.64 A4.84 4.84 0 0 0 7.8 32.84" fill="#7C5CFF" stroke="#7C5CFF"/><path d="M7.8 32.84 A4.84 4.84 0 0 0 12.64 37.68 H34.2 V28" fill="none" stroke="#7C5CFF"/></g><path d="M31.5 31.5 L42 42" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31.5 31.5 L42 42" fill="none" stroke="#FF5263"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {cover: null, mark: null},
  motion: [{verb: "open", part: "cover", hinge: [7.8, 21.4], mode: "fold", axis: "x", fold: 0.86, hold: 60, material: "paper", sfx: "touch"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150}],
};
