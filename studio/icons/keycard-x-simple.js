// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "keycard-x-simple",
  label: "Room keycard x simple",
  group: "Room & key actions",
  story: "Card taps in, x shakes no",
  color: "#D6409F",
  accent: "#FF5263",
  body: "plastic",
  size: 0.1,
  simple: "keycard-x",
  line: `<g data-part="base"><path class="s n" d="M26.45 37.68 L12.59 37.65 L12.1 37.57 L11.17 37.24 L10.34 36.72 L9.64 36.02 L9.12 35.19 L8.79 34.26 L8.68 33.28 L8.68 9.52 L8.79 8.54 L9.12 7.61 L9.64 6.78 L9.97 6.41 L10.74 5.79 L11.17 5.56 L12.1 5.23 L13.08 5.12 L29.41 5.15 L29.9 5.23 L30.83 5.56 L31.66 6.08 L32.36 6.78 L32.88 7.61 L33.21 8.54 L33.32 9.52 L33.32 25.36 L31.82 25.15 L31.06 25.17 L30.29 25.24 L28.84 25.69 L27.54 26.47 L26.99 26.99 L26.48 27.54 L25.69 28.83 L25.24 30.28 L25.16 31.81 L25.28 32.59 L25.67 34.06 L26.03 34.76 L26.44 35.41 L27.55 36.57 L27.46 37.08 Z"/><path class="s lt" d="M24.52 24.92 A3.52 3.52 0 0 1 21 28.44 A3.52 3.52 0 0 1 17.48 24.92 A3.52 3.52 0 0 1 21 21.4 A3.52 3.52 0 0 1 24.52 24.92 Z"/><path d="M26.69 37.68 L12.59 37.65 L11.63 37.43 L10.74 37.01 L10.15 36.56 L9.8 36.21 L9.23 35.41 L9.01 34.96 L8.79 34.26 L8.68 33.28 L8.68 9.52 L8.71 9.03 L8.85 8.3 L9.23 7.39 L9.49 6.97 L9.97 6.41 L10.74 5.79 L11.17 5.56 L11.86 5.29 L12.83 5.13 L29.17 5.13 L29.9 5.23 L30.37 5.37 L30.83 5.56 L31.47 5.93 L32.2 6.59 L32.77 7.39 L33.15 8.3 L33.29 9.03 L33.32 25.36"/><path d="M15.72 12.6 H26.28"/><path d="M21 28.44 V31.96"/></g><g data-part="mark"><path class="liq" d="M31.5 31.5 L42 42 M42 31.5 L31.5 42"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M13.08 5.12 H28.92 A4.4 4.4 0 0 1 33.32 9.52 V33.28 A4.4 4.4 0 0 1 28.92 37.68 H13.08 A4.4 4.4 0 0 1 8.68 33.28 V9.52 A4.4 4.4 0 0 1 13.08 5.12 Z"/><path class="ko i" d="M15.72 12.6 H26.28"/><path class="ko i" d="M24.52 24.92 A3.52 3.52 0 0 1 21 28.44 A3.52 3.52 0 0 1 17.48 24.92 A3.52 3.52 0 0 1 21 21.4 A3.52 3.52 0 0 1 24.52 24.92 Z"/><path class="ko i" d="M21 28.44 V31.96"/></g><path class="gap i" d="M31.5 31.5 L42 42"/><path class="gap i" d="M42 31.5 L31.5 42"/><g data-part="mark"><path class="i" d="M31.5 31.5 L42 42"/><path class="i" d="M42 31.5 L31.5 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M13.08 5.12 H28.92 A4.4 4.4 0 0 1 33.32 9.52 V33.28 A4.4 4.4 0 0 1 28.92 37.68 H13.08 A4.4 4.4 0 0 1 8.68 33.28 V9.52 A4.4 4.4 0 0 1 13.08 5.12 Z" fill="#D6409F" stroke="#D6409F"/><path d="M15.72 12.6 H26.28" fill="none" stroke="#fff"/><path d="M24.52 24.92 A3.52 3.52 0 0 1 21 28.44 A3.52 3.52 0 0 1 17.48 24.92 A3.52 3.52 0 0 1 21 21.4 A3.52 3.52 0 0 1 24.52 24.92 Z" fill="none" stroke="#fff"/><path d="M21 28.44 V31.96" fill="none" stroke="#fff"/></g><path d="M31.5 31.5 L42 42" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31.5 31.5 L42 42" fill="none" stroke="#FF5263"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, -2.4], hold: 50, sfx: "swipe", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150}],
};
