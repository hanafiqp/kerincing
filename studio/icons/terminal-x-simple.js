// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "terminal-x-simple",
  label: "Terminal x simple",
  group: "Device actions",
  story: "Cursor blinks, x shakes no",
  color: "#12B886",
  accent: "#FF5263",
  body: "ui",
  size: 0.9,
  simple: "terminal-x",
  line: `<g data-part="base"><path class="s n" d="M26.89 36.36 L7.75 36.33 L7.26 36.25 L6.33 35.92 L5.5 35.4 L5.13 35.07 L4.8 34.7 L4.28 33.87 L3.95 32.94 L3.84 31.96 L3.87 10.35 L3.95 9.86 L4.28 8.93 L4.8 8.1 L5.5 7.4 L5.9 7.11 L6.79 6.69 L7.26 6.55 L8.24 6.44 L34.25 6.47 L34.74 6.55 L35.67 6.88 L36.5 7.4 L36.87 7.73 L37.49 8.5 L37.72 8.93 L38.05 9.86 L38.16 10.84 L38.16 26.07 L37.37 27.17 L36.73 27.75 L35.35 26.44 L34.53 25.87 L32.75 25.23 L30.89 25.14 L29.98 25.3 L28.28 25.98 L27.51 26.5 L26.85 27.13 L25.83 28.65 L25.48 29.5 L25.16 31.32 L25.2 32.24 L25.67 34.05 L26.11 34.9 L26.71 35.68 Z"/><path d="M27.07 36.36 L7.99 36.35 L7.02 36.19 L6.11 35.81 L5.31 35.24 L4.8 34.7 L4.39 34.09 L4.09 33.41 L3.95 32.94 L3.85 32.21 L3.84 10.84 L3.95 9.86 L4.28 8.93 L4.65 8.29 L5.31 7.56 L5.9 7.11 L6.79 6.69 L7.5 6.5 L8.24 6.44 L33.76 6.44 L34.74 6.55 L35.21 6.69 L35.89 6.99 L36.5 7.4 L36.87 7.73 L37.49 8.5 L37.91 9.39 L38.13 10.35 L38.16 26.25"/><path d="M11.32 15.68 L17.04 21.4 L11.32 27.12"/><path d="M22.76 27.56 L26.25 27.56"/></g><g data-part="mark"><path class="liq" d="M31.5 31.5 L42 42 M42 31.5 L31.5 42"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M8.24 6.44 H33.76 A4.4 4.4 0 0 1 38.16 10.84 V31.96 A4.4 4.4 0 0 1 33.76 36.36 H8.24 A4.4 4.4 0 0 1 3.84 31.96 V10.84 A4.4 4.4 0 0 1 8.24 6.44 Z"/><path class="ko i" d="M11.32 15.68 L17.04 21.4 L11.32 27.12"/><path class="ko i" d="M22.76 27.56 H30.24"/></g><path class="gap i" d="M31.5 31.5 L42 42"/><path class="gap i" d="M42 31.5 L31.5 42"/><g data-part="mark"><path class="i" d="M31.5 31.5 L42 42"/><path class="i" d="M42 31.5 L31.5 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M8.24 6.44 H33.76 A4.4 4.4 0 0 1 38.16 10.84 V31.96 A4.4 4.4 0 0 1 33.76 36.36 H8.24 A4.4 4.4 0 0 1 3.84 31.96 V10.84 A4.4 4.4 0 0 1 8.24 6.44 Z" fill="#12B886" stroke="#12B886"/><path d="M11.32 15.68 L17.04 21.4 L11.32 27.12" fill="none" stroke="#fff"/><path d="M22.76 27.56 H30.24" fill="none" stroke="#fff"/></g><path d="M31.5 31.5 L42 42" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31.5 31.5 L42 42" fill="none" stroke="#FF5263"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.6, sfx: "typing", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150}],
};
