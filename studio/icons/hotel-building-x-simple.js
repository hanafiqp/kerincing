// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "hotel-building-x-simple",
  label: "Hotel building x simple",
  group: "Stays",
  story: "Lift dings, x shakes no",
  color: "#8B5CF6",
  accent: "#FF5263",
  body: "stone",
  size: 7,
  simple: "hotel-building-x",
  line: `<g data-part="base"><path class="s n" d="M27.18 37.24 L6.92 37.24 L6.92 9.08 L7.04 8.17 L7.19 7.73 L7.65 6.94 L7.95 6.59 L8.68 6.03 L9.53 5.68 L10.44 5.56 L31.56 5.56 L32.47 5.68 L33.32 6.03 L34.05 6.59 L34.35 6.94 L34.81 7.73 L34.96 8.17 L35.08 9.08 L35.08 25.88 L34.4 25.8 L33.63 25.47 L32.03 25.18 L31.18 25.11 L29.59 25.42 L28.82 25.7 L27.44 26.56 L26.86 27.13 L26.39 27.79 L25.57 29.18 L25.32 29.95 L25.15 31.58 L25.24 32.41 L25.39 33.22 L26.03 34.76 L26.53 35.46 L27.65 36.68 Z"/><path d="M6.92 37.24 L6.93 8.84 L6.99 8.36 L7.12 7.9 L7.31 7.46 L7.56 7.05 L7.87 6.68 L8.22 6.35 L8.61 6.07 L9.04 5.85 L9.72 5.63 L10.44 5.56 L31.56 5.56 L32.04 5.59 L32.74 5.76 L33.18 5.95 L33.78 6.35 L34.29 6.86 L34.69 7.46 L34.95 8.13 L35.07 8.84 L35.08 26.03 M3.4 37.24 L27.12 37.24"/><path d="M16.6 12.6 V23.16 M25.4 12.6 V23.16 M16.6 17.88 H25.4"/><path d="M17.48 37.24 V30.2 H24.52 V37.24"/></g><g data-part="mark"><path class="liq" d="M31.5 31.5 L42 42 M42 31.5 L31.5 42"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M6.92 37.24 V9.08 A3.52 3.52 0 0 1 10.44 5.56 H31.56 A3.52 3.52 0 0 1 35.08 9.08 V37.24"/><path class="i" d="M3.4 37.24 H38.6"/><path class="ko i" d="M16.6 12.6 V23.16"/><path class="ko i" d="M25.4 12.6 V23.16"/><path class="ko i" d="M16.6 17.88 H25.4"/><path class="ko i" d="M17.48 37.24 V30.2 H24.52 V37.24"/></g><path class="gap i" d="M31.5 31.5 L42 42"/><path class="gap i" d="M42 31.5 L31.5 42"/><g data-part="mark"><path class="i" d="M31.5 31.5 L42 42"/><path class="i" d="M42 31.5 L31.5 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M6.92 37.24 V9.08 A3.52 3.52 0 0 1 10.44 5.56 H31.56 A3.52 3.52 0 0 1 35.08 9.08 V37.24" fill="#8B5CF6" stroke="#8B5CF6"/><path d="M3.4 37.24 H38.6" fill="none" stroke="#8B5CF6"/><path d="M16.6 12.6 V23.16" fill="none" stroke="#fff"/><path d="M25.4 12.6 V23.16" fill="none" stroke="#fff"/><path d="M16.6 17.88 H25.4" fill="none" stroke="#fff"/><path d="M17.48 37.24 V30.2 H24.52 V37.24" fill="none" stroke="#fff"/></g><path d="M31.5 31.5 L42 42" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31.5 31.5 L42 42" fill="none" stroke="#FF5263"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.4, sfx: "bike-bell", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150}],
};
