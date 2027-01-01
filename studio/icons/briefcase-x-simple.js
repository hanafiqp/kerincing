// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "briefcase-x-simple",
  label: "Briefcase x simple",
  group: "Basic shopping",
  story: "Case swings, x shakes no",
  color: "#B9743F",
  accent: "#FF5263",
  body: "leather",
  size: 1.2,
  simple: "briefcase-x",
  line: `<g data-part="case"><path class="s n" d="M26.89 36.36 L7.75 36.33 L7.26 36.25 L6.33 35.92 L5.5 35.4 L5.13 35.07 L4.8 34.7 L4.28 33.87 L3.95 32.94 L3.84 31.96 L3.87 16.51 L4.09 15.55 L4.51 14.66 L5.13 13.89 L5.9 13.27 L6.79 12.85 L7.75 12.63 L8.24 12.6 L34.25 12.63 L34.74 12.71 L35.67 13.04 L36.5 13.56 L37.2 14.26 L37.72 15.09 L37.91 15.55 L38.05 16.02 L38.16 17 L38.16 25.98 L37.36 27.17 L36.72 27.75 L35.34 26.45 L34.52 25.88 L32.74 25.23 L30.89 25.15 L29.98 25.3 L28.27 25.99 L27.51 26.5 L26.85 27.14 L25.82 28.65 L25.48 29.51 L25.16 31.32 L25.2 32.25 L25.67 34.05 L26.11 34.9 L26.71 35.68 Z"/><path d="M27.07 36.36 L7.99 36.35 L7.26 36.25 L6.56 36.03 L5.9 35.69 L5.13 35.07 L4.65 34.51 L4.28 33.87 L3.95 32.94 L3.85 32.21 L3.84 17 L3.95 16.02 L4.17 15.32 L4.65 14.45 L5.31 13.72 L5.9 13.27 L6.56 12.93 L7.26 12.71 L7.99 12.61 L33.76 12.6 L34.5 12.66 L35.21 12.85 L36.1 13.27 L36.69 13.72 L37.04 14.07 L37.61 14.87 L37.83 15.32 L38.05 16.02 L38.16 17 L38.16 26.23"/><path d="M14.4 12.6 V9.08 A3.52 3.52 0 0 1 17.92 5.56 H24.08 A3.52 3.52 0 0 1 27.6 9.08 V12.6 M3.84 23.16 H38.16 M21 20.52 V25.8"/></g><g data-part="mark"><path class="liq" d="M31.5 31.5 L42 42 M42 31.5 L31.5 42"/></g>`,
  glyph: `<g data-part="case"><path class="b" d="M8.24 12.6 H33.76 A4.4 4.4 0 0 1 38.16 17 V31.96 A4.4 4.4 0 0 1 33.76 36.36 H8.24 A4.4 4.4 0 0 1 3.84 31.96 V17 A4.4 4.4 0 0 1 8.24 12.6 Z"/><path class="i" d="M14.4 12.6 V9.08 A3.52 3.52 0 0 1 17.92 5.56 H24.08 A3.52 3.52 0 0 1 27.6 9.08 V12.6"/><path class="ko i" d="M3.84 23.16 H38.16"/><path class="ko i" d="M21 20.52 V25.8"/></g><path class="gap i" d="M31.5 31.5 L42 42"/><path class="gap i" d="M42 31.5 L31.5 42"/><g data-part="mark"><path class="i" d="M31.5 31.5 L42 42"/><path class="i" d="M42 31.5 L31.5 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="case"><path d="M8.24 12.6 H33.76 A4.4 4.4 0 0 1 38.16 17 V31.96 A4.4 4.4 0 0 1 33.76 36.36 H8.24 A4.4 4.4 0 0 1 3.84 31.96 V17 A4.4 4.4 0 0 1 8.24 12.6 Z" fill="#B9743F" stroke="#B9743F"/><path d="M14.4 12.6 V9.08 A3.52 3.52 0 0 1 17.92 5.56 H24.08 A3.52 3.52 0 0 1 27.6 9.08 V12.6" fill="none" stroke="#B9743F"/><path d="M3.84 23.16 H38.16" fill="none" stroke="#fff"/><path d="M21 20.52 V25.8" fill="none" stroke="#fff"/></g><path d="M31.5 31.5 L42 42" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31.5 31.5 L42 42" fill="none" stroke="#FF5263"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {case: null, mark: null},
  motion: [{verb: "ring", part: "case", pivot: [21, 5.6], amp: 6, cycles: 1, tone: "none", sfx: "touch"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150}],
};
