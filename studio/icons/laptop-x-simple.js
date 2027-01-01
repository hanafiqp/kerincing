// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "laptop-x-simple",
  label: "Laptop x simple",
  group: "Basic devices",
  story: "Laptop taps, x shakes no",
  color: "#5B6CFF",
  accent: "#FF5263",
  body: "plastic",
  size: 0.9,
  simple: "laptop-x",
  line: `<g data-part="base"><path class="s n" d="M26.18 27.56 L10.42 27.53 L9.97 27.44 L9.12 27.09 L8.39 26.53 L8.09 26.18 L7.63 25.39 L7.39 24.5 L7.36 24.04 L7.39 10.82 L7.63 9.93 L8.09 9.14 L8.74 8.49 L9.53 8.03 L10.42 7.79 L10.88 7.76 L31.12 7.76 L32.03 7.88 L32.47 8.03 L32.88 8.23 L33.61 8.79 L34.17 9.52 L34.37 9.93 L34.61 10.82 L34.64 11.28 L34.64 24.04 L34.61 24.5 L34.37 25.39 L34.15 25.75 L33.79 25.53 L33.09 25.32 L31.64 25.12 L30.91 25.13 L29.87 25.37 L28.83 25.69 L28.21 26.04 L27.66 26.5 L27.33 26.66 L26.58 27.43 Z"/><path d="M26.37 27.56 L10.64 27.55 L9.93 27.43 L9.26 27.17 L8.66 26.77 L8.15 26.26 L7.75 25.66 L7.56 25.22 L7.43 24.76 L7.37 24.28 L7.36 11.28 L7.39 10.8 L7.56 10.1 L7.75 9.66 L8 9.25 L8.31 8.88 L8.66 8.55 L9.26 8.15 L9.7 7.96 L10.16 7.83 L10.88 7.76 L31.12 7.76 L31.6 7.79 L32.3 7.96 L32.74 8.15 L33.15 8.4 L33.69 8.88 L34.13 9.45 L34.35 9.88 L34.51 10.33 L34.63 11.04 L34.64 24.04 L34.57 24.76 L34.44 25.22 L34.25 25.66"/><path d="M3.84 34.6 L25.73 34.6"/></g><g data-part="mark"><path class="liq" d="M31.5 31.5 L42 42 M42 31.5 L31.5 42"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M10.88 7.76 H31.12 A3.52 3.52 0 0 1 34.64 11.28 V24.04 A3.52 3.52 0 0 1 31.12 27.56 H10.88 A3.52 3.52 0 0 1 7.36 24.04 V11.28 A3.52 3.52 0 0 1 10.88 7.76 Z"/><path class="i" d="M3.84 34.6 H38.16"/></g><path class="gap i" d="M31.5 31.5 L42 42"/><path class="gap i" d="M42 31.5 L31.5 42"/><g data-part="mark"><path class="i" d="M31.5 31.5 L42 42"/><path class="i" d="M42 31.5 L31.5 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M10.88 7.76 H31.12 A3.52 3.52 0 0 1 34.64 11.28 V24.04 A3.52 3.52 0 0 1 31.12 27.56 H10.88 A3.52 3.52 0 0 1 7.36 24.04 V11.28 A3.52 3.52 0 0 1 10.88 7.76 Z" fill="#5B6CFF" stroke="#5B6CFF"/><path d="M3.84 34.6 H38.16" fill="none" stroke="#5B6CFF"/></g><path d="M31.5 31.5 L42 42" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31.5 31.5 L42 42" fill="none" stroke="#FF5263"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.6, sfx: "touch", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150}],
};
