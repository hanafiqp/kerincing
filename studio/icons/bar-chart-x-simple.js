// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bar-chart-x-simple",
  label: "Bar chart x simple",
  group: "Chart actions",
  story: "Bars grow, x shakes no",
  color: "#3B82F6",
  accent: "#FF5263",
  body: "ui",
  size: 0.6,
  simple: "bar-chart-x",
  line: `<g data-part="base"><path class="s" d="M19.68 5.56 H22.32 A2.64 2.64 0 0 1 24.96 8.2 V34.6 A2.64 2.64 0 0 1 22.32 37.24 H19.68 A2.64 2.64 0 0 1 17.04 34.6 V8.2 A2.64 2.64 0 0 1 19.68 5.56 Z"/><path class="s n" d="M29.8 25.31 L29.84 16.54 L30.15 15.68 L30.74 14.98 L31.54 14.52 L32.44 14.36 L35.08 14.36 L35.98 14.52 L36.78 14.98 L37.37 15.68 L37.56 16.1 L37.72 17 L37.72 26.29 L37.4 27.07 L36.89 27.65 L36.66 27.65 L35.61 26.61 L34.37 25.81 L34.05 25.68 L32.3 25.18 L30.87 25.16 L30.19 25.3 Z"/><path class="s" d="M6.92 22.28 H9.56 A2.64 2.64 0 0 1 12.2 24.92 V34.6 A2.64 2.64 0 0 1 9.56 37.24 H6.92 A2.64 2.64 0 0 1 4.28 34.6 V24.92 A2.64 2.64 0 0 1 6.92 22.28 Z"/><path d="M29.8 25.18 L29.8 17 L29.84 16.51 L30.08 15.82 L30.33 15.41 L30.85 14.89 L31.26 14.64 L31.72 14.46 L32.44 14.36 L35.08 14.36 L35.57 14.4 L36.03 14.54 L36.47 14.76 L37.03 15.22 L37.44 15.82 L37.68 16.51 L37.72 17 L37.72 26.67"/></g><g data-part="mark"><path class="liq" d="M31.5 31.5 L42 42 M42 31.5 L31.5 42"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M19.68 5.56 H22.32 A2.64 2.64 0 0 1 24.96 8.2 V34.6 A2.64 2.64 0 0 1 22.32 37.24 H19.68 A2.64 2.64 0 0 1 17.04 34.6 V8.2 A2.64 2.64 0 0 1 19.68 5.56 Z"/><path class="b" d="M32.44 14.36 H35.08 A2.64 2.64 0 0 1 37.72 17 V34.6 A2.64 2.64 0 0 1 35.08 37.24 H32.44 A2.64 2.64 0 0 1 29.8 34.6 V17 A2.64 2.64 0 0 1 32.44 14.36 Z"/><path class="b" d="M6.92 22.28 H9.56 A2.64 2.64 0 0 1 12.2 24.92 V34.6 A2.64 2.64 0 0 1 9.56 37.24 H6.92 A2.64 2.64 0 0 1 4.28 34.6 V24.92 A2.64 2.64 0 0 1 6.92 22.28 Z"/></g><path class="gap i" d="M31.5 31.5 L42 42"/><path class="gap i" d="M42 31.5 L31.5 42"/><g data-part="mark"><path class="i" d="M31.5 31.5 L42 42"/><path class="i" d="M42 31.5 L31.5 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M19.68 5.56 H22.32 A2.64 2.64 0 0 1 24.96 8.2 V34.6 A2.64 2.64 0 0 1 22.32 37.24 H19.68 A2.64 2.64 0 0 1 17.04 34.6 V8.2 A2.64 2.64 0 0 1 19.68 5.56 Z" fill="#3B82F6" stroke="#3B82F6"/><path d="M32.44 14.36 H35.08 A2.64 2.64 0 0 1 37.72 17 V34.6 A2.64 2.64 0 0 1 35.08 37.24 H32.44 A2.64 2.64 0 0 1 29.8 34.6 V17 A2.64 2.64 0 0 1 32.44 14.36 Z" fill="#3B82F6" stroke="#3B82F6"/><path d="M6.92 22.28 H9.56 A2.64 2.64 0 0 1 12.2 24.92 V34.6 A2.64 2.64 0 0 1 9.56 37.24 H6.92 A2.64 2.64 0 0 1 4.28 34.6 V24.92 A2.64 2.64 0 0 1 6.92 22.28 Z" fill="#3B82F6" stroke="#3B82F6"/></g><path d="M31.5 31.5 L42 42" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31.5 31.5 L42 42" fill="none" stroke="#FF5263"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, -2], hold: 50, sfx: "count", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150}],
};
