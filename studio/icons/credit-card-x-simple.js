// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "credit-card-x-simple",
  label: "Credit card x simple",
  group: "Basic shopping",
  story: "Card swipes, x shakes no",
  color: "#FF6B5B",
  accent: "#FFC83D",
  body: "plastic",
  size: 0.4,
  simple: "credit-card-x",
  line: `<g data-part="base"><path class="s n" d="M25.5 34.5 L9.5 34.48 L8.53 34.32 L7.59 33.99 L6.72 33.52 L5.59 32.56 L4.98 31.78 L4.51 30.91 L4.18 29.97 L4.02 29 L4.02 13 L4.18 12.03 L4.51 11.09 L4.98 10.22 L5.59 9.44 L6.31 8.77 L7.14 8.22 L8.05 7.83 L9.5 7.52 L35.5 7.52 L36.47 7.68 L37.41 8.01 L38.28 8.48 L39.06 9.09 L39.73 9.81 L40.49 11.09 L40.82 12.03 L40.98 13 L41 25 L38.22 26.35 L36.78 27.75 L36.11 27.07 L35.35 26.44 L34.51 25.88 L33.6 25.48 L32.67 25.25 L30.76 25.21 L29.83 25.39 L28.08 26.14 L27.3 26.69 L26.63 27.36 L26.09 28.14 L25.35 29.9 L25.18 30.83 L25.16 31.8 L25.23 32.74 L25.56 33.7 Z"/><path d="M25.75 34.5 L10 34.5 L9.26 34.45 L8.77 34.37 L8.05 34.17 L7.59 33.99 L6.93 33.65 L6.51 33.38 L5.94 32.91 L5.59 32.56 L5.12 31.99 L4.61 31.14 L4.33 30.45 L4.13 29.73 L4.01 28.75 L4.02 13 L4.13 12.27 L4.33 11.55 L4.61 10.86 L4.85 10.43 L5.27 9.81 L5.76 9.26 L6.31 8.77 L6.93 8.35 L7.59 8.01 L8.29 7.75 L9.01 7.58 L10 7.5 L35.25 7.51 L35.99 7.58 L36.47 7.68 L37.18 7.91 L37.64 8.11 L38.28 8.48 L38.88 8.92 L39.24 9.26 L39.73 9.81 L40.15 10.43 L40.49 11.09 L40.75 11.79 L40.87 12.27 L40.98 13 L41 13.5 L41 25"/><path d="M4 16.8 H41 M12 26 H17"/></g><g data-part="mark"><path class="liq" d="M31.5 31.5 L42 42 M42 31.5 L31.5 42"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M10 7.5 H35 A6 6 0 0 1 41 13.5 V28.5 A6 6 0 0 1 35 34.5 H10 A6 6 0 0 1 4 28.5 V13.5 A6 6 0 0 1 10 7.5 Z"/><path class="ko i" d="M4 16.8 H41"/><path class="ko i" d="M12 26 H17"/><path class="gap i" d="M31.5 31.5 L42 42"/><path class="gap i" d="M42 31.5 L31.5 42"/></g><g data-part="mark"><path class="i" d="M31.5 31.5 L42 42"/><path class="i" d="M42 31.5 L31.5 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M10 7.5 H35 A6 6 0 0 1 41 13.5 V28.5 A6 6 0 0 1 35 34.5 H10 A6 6 0 0 1 4 28.5 V13.5 A6 6 0 0 1 10 7.5 Z" fill="#FF6B5B" stroke="#FF6B5B"/><path d="M4 16.8 H41" fill="none" stroke="#fff"/><path d="M12 26 H17" fill="none" stroke="#fff"/><path d="M31.5 31.5 L42 42" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#fff" stroke-width="8.8"/></g><g data-part="mark"><path d="M31.5 31.5 L42 42" fill="none" stroke="#FFC83D"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", part: "base", by: [0, -3], hold: 50, material: "zip", sfx: "touch"}, {verb: "ring", part: "mark", pivot: [36.75, 36.75], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150}],
};
