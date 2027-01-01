// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "suitcase-x-simple",
  label: "Suitcase x simple",
  group: "Flights & bags",
  story: "Case lands on its feet, x shakes no",
  color: "#FF8A3D",
  accent: "#FF5263",
  body: "leather",
  size: 1.2,
  simple: "suitcase-x",
  line: `<g data-part="base"><path class="s n" d="M27 36.36 L10 36.36 L9.01 36.27 L7.58 35.82 L6.32 35.02 L5.31 33.92 L4.82 33.06 L4.47 32.12 L4.28 30.64 L4.3 18.7 L4.47 17.72 L5.05 16.34 L5.62 15.52 L6.72 14.51 L7.58 14.02 L8.52 13.67 L10 13.48 L32.5 13.5 L33.96 13.82 L35.28 14.51 L36.38 15.52 L36.95 16.34 L37.38 17.24 L37.63 18.21 L37.72 19.2 L37.72 26.66 L37.04 27.45 L36.43 27.46 L35 26.19 L34.18 25.75 L33.3 25.36 L31.52 25.18 L30.59 25.19 L28.85 25.68 L27.34 26.65 L26.71 27.29 L25.73 28.79 L25.4 29.63 L25.12 31.41 L25.17 32.32 L25.66 34.09 L26.11 34.92 L26.71 35.69 Z"/><path d="M27.25 36.36 L9.5 36.34 L8.52 36.17 L7.58 35.82 L6.72 35.33 L5.96 34.68 L5.31 33.92 L4.82 33.06 L4.47 32.12 L4.3 31.14 L4.28 19.2 L4.37 18.21 L4.47 17.72 L4.72 17.01 L4.93 16.56 L5.31 15.92 L5.62 15.52 L6.14 14.98 L6.93 14.38 L7.81 13.92 L8.76 13.62 L9.75 13.49 L32 13.48 L32.99 13.57 L33.96 13.82 L34.42 14.02 L35.07 14.38 L35.68 14.82 L36.04 15.16 L36.38 15.52 L36.82 16.13 L37.18 16.78 L37.46 17.48 L37.63 18.21 L37.71 18.95 L37.72 26.66"/><path d="M13.08 13.48 L13.08 36.36 M28.92 13.48 L28.92 25.42"/><path d="M14.84 13.48 v-3.08 A3.96 3.96 0 0 1 18.8 6.44 h4.4 a3.96 3.96 0 0 1 3.96 3.96 V13.48"/></g><g data-part="mark"><path class="liq" d="M31.5 31.5 L42 42 M42 31.5 L31.5 42"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M10 13.48 H32 A5.72 5.72 0 0 1 37.72 19.2 V30.64 A5.72 5.72 0 0 1 32 36.36 H10 A5.72 5.72 0 0 1 4.28 30.64 V19.2 A5.72 5.72 0 0 1 10 13.48 Z"/><path class="i" d="M14.84 13.48 v-3.08 A3.96 3.96 0 0 1 18.8 6.44 h4.4 a3.96 3.96 0 0 1 3.96 3.96 V13.48"/><path class="ko i" d="M13.08 13.48 v22.88"/><path class="ko i" d="M28.92 13.48 v22.88"/></g><path class="gap i" d="M31.5 31.5 L42 42"/><path class="gap i" d="M42 31.5 L31.5 42"/><g data-part="mark"><path class="i" d="M31.5 31.5 L42 42"/><path class="i" d="M42 31.5 L31.5 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M10 13.48 H32 A5.72 5.72 0 0 1 37.72 19.2 V30.64 A5.72 5.72 0 0 1 32 36.36 H10 A5.72 5.72 0 0 1 4.28 30.64 V19.2 A5.72 5.72 0 0 1 10 13.48 Z" fill="#FF8A3D" stroke="#FF8A3D"/><path d="M14.84 13.48 v-3.08 A3.96 3.96 0 0 1 18.8 6.44 h4.4 a3.96 3.96 0 0 1 3.96 3.96 V13.48" fill="none" stroke="#FF8A3D"/><path d="M13.08 13.48 v22.88" fill="none" stroke="#fff"/><path d="M28.92 13.48 v22.88" fill="none" stroke="#fff"/></g><path d="M31.5 31.5 L42 42" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31.5 31.5 L42 42" fill="none" stroke="#FF5263"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, -2.4], hold: 50, sfx: "boot", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150}],
};
