// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "tablet-x-simple",
  label: "Tablet x simple",
  group: "Device actions",
  story: "Tablet tilts, x shakes no",
  color: "#14B8A6",
  accent: "#FF5263",
  body: "glass",
  size: 0.8,
  simple: "tablet-x",
  line: `<g data-part="base"><path class="s n" d="M25.67 38.56 L9.95 38.53 L9.46 38.45 L8.53 38.12 L7.7 37.6 L7 36.9 L6.48 36.07 L6.15 35.14 L6.04 34.16 L6.04 8.64 L6.15 7.66 L6.48 6.73 L7 5.9 L7.7 5.2 L8.53 4.68 L8.99 4.49 L9.46 4.35 L10.44 4.24 L31.56 4.24 L32.54 4.35 L33.47 4.68 L34.3 5.2 L34.67 5.53 L35.29 6.3 L35.71 7.19 L35.85 7.66 L35.96 8.64 L35.96 26.8 L34.4 25.8 L33.54 25.5 L32.64 25.26 L30.79 25.2 L29.89 25.36 L28.19 26.05 L27.44 26.56 L26.79 27.2 L25.78 28.72 L25.44 29.57 L25.13 31.37 L25.18 32.3 L25.66 34.1 L26.1 34.94 L27.36 36.41 L27.45 37.03 L26.8 37.71 Z"/><path d="M26.09 38.56 L9.95 38.53 L9.46 38.45 L8.76 38.23 L7.89 37.75 L7.16 37.09 L6.59 36.29 L6.29 35.61 L6.15 35.14 L6.04 34.16 L6.04 8.64 L6.1 7.9 L6.29 7.19 L6.59 6.51 L7 5.9 L7.7 5.2 L8.53 4.68 L9.46 4.35 L10.19 4.25 L31.81 4.25 L32.54 4.35 L33.01 4.49 L33.47 4.68 L34.11 5.05 L34.67 5.53 L35.29 6.3 L35.71 7.19 L35.93 8.15 L35.96 26.73"/><path d="M18.36 31.52 H23.64"/></g><g data-part="mark"><path class="liq" d="M31.5 31.5 L42 42 M42 31.5 L31.5 42"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M10.44 4.24 H31.56 A4.4 4.4 0 0 1 35.96 8.64 V34.16 A4.4 4.4 0 0 1 31.56 38.56 H10.44 A4.4 4.4 0 0 1 6.04 34.16 V8.64 A4.4 4.4 0 0 1 10.44 4.24 Z"/><path class="ko i" d="M18.36 31.52 H23.64"/></g><path class="gap i" d="M31.5 31.5 L42 42"/><path class="gap i" d="M42 31.5 L31.5 42"/><g data-part="mark"><path class="i" d="M31.5 31.5 L42 42"/><path class="i" d="M42 31.5 L31.5 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M10.44 4.24 H31.56 A4.4 4.4 0 0 1 35.96 8.64 V34.16 A4.4 4.4 0 0 1 31.56 38.56 H10.44 A4.4 4.4 0 0 1 6.04 34.16 V8.64 A4.4 4.4 0 0 1 10.44 4.24 Z" fill="#14B8A6" stroke="#14B8A6"/><path d="M18.36 31.52 H23.64" fill="none" stroke="#fff"/></g><path d="M31.5 31.5 L42 42" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31.5 31.5 L42 42" fill="none" stroke="#FF5263"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 5, cycles: 1, tone: "none", sfx: "click", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150}],
};
