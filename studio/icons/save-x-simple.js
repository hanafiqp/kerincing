// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "save-x-simple",
  label: "Save x simple",
  group: "Basic documents",
  story: "Shutter clicks, x shakes no",
  color: "#E64980",
  accent: "#FFC83D",
  body: "plastic",
  size: 0.6,
  simple: "save-x",
  line: `<path class="s n" d="M26.97 37.24 L9.07 37.21 L8.11 36.99 L7.22 36.57 L6.45 35.95 L5.83 35.18 L5.6 34.75 L5.27 33.82 L5.16 32.84 L5.16 9.96 L5.19 9.47 L5.41 8.51 L5.83 7.62 L6.45 6.85 L6.82 6.52 L7.65 6 L8.58 5.67 L9.07 5.59 L27.16 5.56 L36.84 15.24 L36.84 27.46 L36.22 27.26 L35.51 26.53 L33.89 25.61 L32.09 25.15 L31.18 25.12 L30.28 25.24 L29.44 25.52 L28.6 25.86 L27.11 26.87 L26.49 27.52 L25.99 28.27 L25.62 29.1 L25.32 29.95 L25.17 30.84 L25.18 31.77 L25.25 32.67 L25.8 34.41 L26.36 35.23 L27.65 36.61 Z"/><path d="M26.97 37.24 L9.07 37.21 L8.34 37.07 L7.43 36.69 L6.63 36.12 L5.97 35.39 L5.6 34.75 L5.41 34.29 L5.27 33.82 L5.17 33.09 L5.16 9.96 L5.22 9.22 L5.49 8.28 L5.83 7.62 L6.45 6.85 L7.01 6.37 L7.65 6 L8.58 5.67 L9.31 5.57 L27.16 5.56 L36.84 15.24 L36.84 27.39 M13.08 37.24 L13.08 25.8 L28.43 25.8"/><g data-part="shutter"><path d="M13.96 5.56 V14.36 H24.52 V5.56"/></g><g data-part="mark"><path class="liq" d="M31.5 31.5 L42 42 M42 31.5 L31.5 42"/></g>`,
  glyph: `<path class="b" d="M9.56 5.56 H27.16 L36.84 15.24 V32.84 A4.4 4.4 0 0 1 32.44 37.24 H9.56 A4.4 4.4 0 0 1 5.16 32.84 V9.96 A4.4 4.4 0 0 1 9.56 5.56 Z"/><g data-part="shutter"><path class="ko i" d="M13.96 5.56 V14.36 H24.52 V5.56"/></g><path class="ko i" d="M13.08 37.24 V25.8 H28.92 V37.24"/><path class="gap i" d="M31.5 31.5 L42 42"/><path class="gap i" d="M42 31.5 L31.5 42"/><g data-part="mark"><path class="i" d="M31.5 31.5 L42 42"/><path class="i" d="M42 31.5 L31.5 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9.56 5.56 H27.16 L36.84 15.24 V32.84 A4.4 4.4 0 0 1 32.44 37.24 H9.56 A4.4 4.4 0 0 1 5.16 32.84 V9.96 A4.4 4.4 0 0 1 9.56 5.56 Z" fill="#E64980" stroke="#E64980"/><g data-part="shutter"><path d="M13.96 5.56 V14.36 H24.52 V5.56" fill="none" stroke="#fff"/></g><path d="M13.08 37.24 V25.8 H28.92 V37.24" fill="none" stroke="#fff"/><path d="M31.5 31.5 L42 42" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31.5 31.5 L42 42" fill="none" stroke="#FFC83D"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {shutter: null, mark: null},
  motion: [{verb: "slide", by: [-3, 0], hold: 50, material: "switch", part: "shutter", sfx: "touch"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150}],
};
