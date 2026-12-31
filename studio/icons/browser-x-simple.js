// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "browser-x-simple",
  label: "Browser x simple",
  group: "Browser & web",
  story: "Window clicks, x shakes no",
  color: "#FF6FA5",
  body: "ui",
  size: 1.3,
  simple: "browser-x",
  line: `<g data-part="window"><path class="s n" d="M26.5 38 L10 38 L9.01 37.92 L7.59 37.49 L6.72 37.02 L5.94 36.41 L4.98 35.28 L4.33 33.95 L4.02 32.5 L4 12 L4.18 10.53 L4.51 9.59 L5.27 8.31 L5.94 7.59 L6.72 6.98 L7.59 6.51 L8.53 6.18 L9.5 6.02 L34 6 L34.99 6.08 L36.41 6.51 L37.69 7.27 L38.73 8.31 L39.49 9.59 L39.82 10.53 L39.98 11.5 L40 25 L37.9 26.61 L37.07 27.46 L36.34 27.36 L35.49 26.53 L34.53 25.87 L33.52 25.5 L32.44 25.23 L31.34 25.15 L30.25 25.26 L29.2 25.56 L28.22 26.03 L27.34 26.66 L26.58 27.43 L25.96 28.31 L25.49 29.3 L25.21 30.35 L25.1 31.44 L25.19 32.54 L25.48 33.62 L25.95 34.64 L26.62 35.59 L27.46 36.42 L27.36 37.15 Z"/><path d="M26.5 38 L10 38 L9.26 37.95 L8.77 37.87 L8.05 37.67 L7.36 37.39 L6.72 37.02 L6.12 36.58 L5.76 36.24 L5.42 35.88 L4.98 35.28 L4.61 34.64 L4.33 33.95 L4.13 33.23 L4.01 32.25 L4.01 11.75 L4.08 11.01 L4.18 10.53 L4.33 10.05 L4.61 9.36 L4.85 8.93 L5.27 8.31 L5.94 7.59 L6.72 6.98 L7.59 6.51 L8.53 6.18 L9.01 6.08 L9.75 6.01 L34.25 6.01 L34.99 6.08 L35.47 6.18 L36.18 6.41 L36.86 6.72 L37.49 7.12 L38.06 7.59 L38.58 8.12 L38.88 8.51 L39.15 8.93 L39.49 9.59 L39.75 10.29 L39.92 11.01 L40 12 L40 25.25"/><path d="M4 15.5 H40"/><circle class="pt" cx="10.5" cy="10.9" r="1.9"/></g><g data-part="mark"><path d="M31.5 31.5 L42 42 M42 31.5 L31.5 42"/></g>`,
  glyph: `<g data-part="window"><path class="b" d="M10 6 H34 A6 6 0 0 1 40 12 V32 A6 6 0 0 1 34 38 H10 A6 6 0 0 1 4 32 V12 A6 6 0 0 1 10 6 Z"/><path class="ko i" d="M4 15.5 H40"/><circle class="ko pt" cx="10.5" cy="10.9" r="1.9"/></g><path class="gap i" d="M31.5 31.5 L42 42"/><path class="gap i" d="M42 31.5 L31.5 42"/><g data-part="mark"><path class="i" d="M31.5 31.5 L42 42"/><path class="i" d="M42 31.5 L31.5 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="window"><path d="M10 6 H34 A6 6 0 0 1 40 12 V32 A6 6 0 0 1 34 38 H10 A6 6 0 0 1 4 32 V12 A6 6 0 0 1 10 6 Z" fill="#FF6FA5" stroke="#FF6FA5"/><path d="M4 15.5 H40" fill="none" stroke="#fff"/><circle cx="10.5" cy="10.9" r="1.9" fill="#fff"/></g><path d="M31.5 31.5 L42 42" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31.5 31.5 L42 42" fill="none" stroke="#FF6FA5"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#FF6FA5"/></g></g></svg>`,
  parts: {window: null, mark: null},
  motion: [{verb: "press", part: "window", depth: 1.6, sfx: "touch"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150}],
};
