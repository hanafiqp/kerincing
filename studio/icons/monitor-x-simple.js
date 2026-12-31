// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "monitor-x-simple",
  label: "Monitor x simple",
  group: "Basic devices",
  story: "Screen wakes, x shakes no",
  color: "#8B5CF6",
  accent: "#FF5263",
  body: "plastic",
  size: 1.6,
  simple: "monitor-x",
  line: `<g data-part="base"><path class="s n" d="M24.93 29.76 L7.75 29.73 L6.79 29.51 L5.9 29.09 L5.13 28.47 L4.8 28.1 L4.28 27.27 L4.09 26.81 L3.95 26.34 L3.84 25.36 L3.84 10.4 L3.95 9.42 L4.28 8.49 L4.51 8.06 L5.13 7.29 L5.9 6.67 L6.33 6.44 L7.26 6.11 L8.24 6 L33.76 6 L34.74 6.11 L35.67 6.44 L36.5 6.96 L37.2 7.66 L37.72 8.49 L37.91 8.95 L38.05 9.42 L38.16 10.4 L38.16 25.36 L38.05 26.34 L37.04 27.45 L36.61 27.65 L35.12 26.28 L34.53 25.87 L33.3 25.36 L31.38 25.13 L29.49 25.49 L28.86 25.67 L28.29 25.97 L27.26 26.73 L26.81 27.18 L26.04 28.21 L25.74 28.77 L25.54 29.4 Z"/><path d="M25.34 29.76 L7.99 29.75 L7.02 29.59 L6.33 29.32 L5.5 28.8 L4.8 28.1 L4.39 27.49 L4.09 26.81 L3.95 26.34 L3.85 25.61 L3.87 9.91 L3.95 9.42 L4.17 8.72 L4.51 8.06 L4.96 7.47 L5.5 6.96 L5.9 6.67 L6.33 6.44 L7.02 6.17 L7.75 6.03 L8.24 6 L33.76 6 L34.5 6.06 L34.98 6.17 L35.67 6.44 L36.1 6.67 L36.87 7.29 L37.49 8.06 L37.91 8.95 L38.13 9.91 L38.16 25.36 L38.05 26.34"/><path d="M21 29.76 L21 36.8 M13.52 36.8 L27.48 36.8"/></g><g data-part="mark"><path class="liq" d="M31.5 31.5 L42 42 M42 31.5 L31.5 42"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M8.24 6 H33.76 A4.4 4.4 0 0 1 38.16 10.4 V25.36 A4.4 4.4 0 0 1 33.76 29.76 H8.24 A4.4 4.4 0 0 1 3.84 25.36 V10.4 A4.4 4.4 0 0 1 8.24 6 Z"/><path class="i" d="M21 29.76 V36.8"/><path class="i" d="M13.52 36.8 H28.48"/></g><path class="gap i" d="M31.5 31.5 L42 42"/><path class="gap i" d="M42 31.5 L31.5 42"/><g data-part="mark"><path class="i" d="M31.5 31.5 L42 42"/><path class="i" d="M42 31.5 L31.5 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M8.24 6 H33.76 A4.4 4.4 0 0 1 38.16 10.4 V25.36 A4.4 4.4 0 0 1 33.76 29.76 H8.24 A4.4 4.4 0 0 1 3.84 25.36 V10.4 A4.4 4.4 0 0 1 8.24 6 Z" fill="#8B5CF6" stroke="#8B5CF6"/><path d="M21 29.76 V36.8" fill="none" stroke="#8B5CF6"/><path d="M13.52 36.8 H28.48" fill="none" stroke="#8B5CF6"/></g><path d="M31.5 31.5 L42 42" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31.5 31.5 L42 42" fill="none" stroke="#FF5263"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.6, sfx: "touch", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150}],
};
