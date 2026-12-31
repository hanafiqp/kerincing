// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bell-x-simple",
  label: "Bell x simple",
  group: "Alerts & status",
  story: "Bell swings, x shakes no",
  color: "#FFB020",
  accent: "#FF5263",
  body: "metal",
  size: 0.8,
  simple: "bell-x",
  line: `<g data-part="bell"><path class="s n" d="M33.02 25.26 L32.1 23.52 L32.09 16.61 L31.9 14.79 L31.31 12.67 L30.79 11.49 L30.14 10.39 L29.08 9.07 L28.16 8.19 L27.14 7.43 L26.01 6.79 L24.36 6.13 L23.02 5.8 L21.59 5.62 L20.1 5.59 L18.65 5.72 L17.28 6 L16 6.43 L14.43 7.2 L13.37 7.93 L12.41 8.76 L11.57 9.71 L10.62 11.11 L10.05 12.27 L9.61 13.5 L9.17 15.69 L9.1 17.08 L9.1 23.52 L4.96 31.34 L24.82 31.34 L25.19 31.03 L25.39 29.65 L25.72 28.79 L26.73 27.26 L27.38 26.62 L28.56 25.89 L30.27 25.25 L31.65 25.12 L32.11 25.14 L32.6 25.28 Z"/><path d="M33.02 25.26 L32.1 23.52 L32.08 16.37 L31.93 14.99 L31.64 13.67 L31.13 12.21 L30.44 10.86 L29.96 10.14 L29.44 9.47 L28.4 8.4 L27.56 7.72 L26.84 7.24 L25.87 6.72 L25.05 6.37 L23.96 6.01 L23.05 5.8 L22.09 5.66 L21.11 5.59 L20.09 5.59 L19.11 5.66 L18.15 5.8 L17.02 6.08 L16.15 6.37 L15.13 6.82 L14.36 7.24 L13.47 7.85 L12.34 8.84 L11.36 9.97 L10.88 10.68 L10.45 11.43 L9.83 12.82 L9.56 13.67 L9.35 14.54 L9.13 16.14 L9.1 23.52 L4.96 31.34 L25.07 31.34"/><path d="M16 37.32 C16.92 38.98 18.58 39.9 20.6 39.9 C22.62 39.9 24.28 38.98 25.2 37.32"/></g><g data-part="mark"><path class="liq" d="M31.5 31.5 L42 42 M42 31.5 L31.5 42"/></g>`,
  glyph: `<g data-part="bell"><path class="b" d="M20.6 5.58 C13.7 5.58 9.1 10.64 9.1 17.08 L9.1 23.52 L4.96 31.34 L36.24 31.34 L32.1 23.52 L32.1 17.08 C32.1 10.64 27.5 5.58 20.6 5.58 Z"/><path class="i" d="M16 37.32 C16.92 38.98 18.58 39.9 20.6 39.9 C22.62 39.9 24.28 38.98 25.2 37.32"/></g><path class="gap i" d="M31.5 31.5 L42 42"/><path class="gap i" d="M42 31.5 L31.5 42"/><g data-part="mark"><path class="i" d="M31.5 31.5 L42 42"/><path class="i" d="M42 31.5 L31.5 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="bell"><path d="M20.6 5.58 C13.7 5.58 9.1 10.64 9.1 17.08 L9.1 23.52 L4.96 31.34 L36.24 31.34 L32.1 23.52 L32.1 17.08 C32.1 10.64 27.5 5.58 20.6 5.58 Z" fill="#FFB020" stroke="#FFB020"/><path d="M16 37.32 C16.92 38.98 18.58 39.9 20.6 39.9 C22.62 39.9 24.28 38.98 25.2 37.32" fill="none" stroke="#FFB020"/></g><path d="M31.5 31.5 L42 42" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31.5 31.5 L42 42" fill="none" stroke="#FF5263"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {bell: null, mark: null},
  motion: [{verb: "ring", part: "bell", pivot: [20.6, 7], amp: 9, cycles: 2, tone: "bell", pitch: 1180}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150}],
};
