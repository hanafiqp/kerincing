// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bulb-x-simple",
  label: "Bulb x simple",
  group: "Device actions",
  story: "Bulb swings, x shakes no",
  color: "#FFB81C",
  accent: "#FF5263",
  body: "glass",
  size: 0.5,
  simple: "bulb-x",
  line: `<g data-part="bulb"><path class="s n" d="M25.23 29.76 L15.28 29.76 L15.09 28.21 L14.87 27.52 L14.41 26.55 L13.61 25.34 L11.01 22.06 L9.99 20.29 L9.41 18.62 L9.13 16.66 L9.21 14.63 L9.63 12.69 L10.36 10.84 L11.39 9.14 L12.69 7.63 L14.22 6.36 L15.06 5.83 L16.4 5.17 L17.33 4.82 L18.77 4.45 L20.25 4.26 L21.25 4.24 L22.74 4.37 L23.71 4.55 L25.14 4.99 L26.06 5.37 L26.94 5.83 L28.18 6.66 L29.31 7.63 L29.99 8.36 L30.9 9.55 L31.64 10.84 L32.37 12.69 L32.71 14.14 L32.84 15.13 L32.83 17.19 L32.69 18.16 L32.33 19.49 L31.82 20.67 L30.99 22.06 L28.61 25.05 L27.78 26.24 L26.53 27.48 L26.49 27.68 L26.04 28.21 L26.01 28.41 L25.7 28.83 L25.57 29.37 L25.38 29.65 Z"/><path d="M25.23 29.76 L15.28 29.76 L15.23 28.95 L15.08 28.19 L14.86 27.49 L14.56 26.83 L14.2 26.2 L13.68 25.44 L11.53 22.76 L10.61 21.44 L10.2 20.72 L9.84 19.94 L9.54 19.1 L9.32 18.19 L9.15 16.94 L9.12 15.87 L9.21 14.63 L9.43 13.41 L9.7 12.45 L10.15 11.29 L10.71 10.18 L11.39 9.14 L12.17 8.17 L13.05 7.29 L14.22 6.36 L15.28 5.71 L16.4 5.17 L17.57 4.75 L18.77 4.45 L20.25 4.26 L21.5 4.25 L22.74 4.37 L23.95 4.61 L25.14 4.99 L26.5 5.59 L27.57 6.22 L28.57 6.97 L29.49 7.81 L30.31 8.74 L31.03 9.75 L31.64 10.84 L32.22 12.21 L32.57 13.41 L32.79 14.63 L32.88 15.87 L32.83 17.2 L32.68 18.19 L32.46 19.1 L32.07 20.14 L31.6 21.08 L30.71 22.44 L28.54 25.15 L27.8 26.2 M17.48 37.68 L24.52 37.68"/></g><g data-part="mark"><path class="liq" d="M31.5 31.5 L42 42 M42 31.5 L31.5 42"/></g>`,
  glyph: `<g data-part="bulb"><path class="b" d="M15.28 29.76 C15.28 24.48 9.12 23.16 9.12 16.12 A11.88 11.88 0 0 1 32.88 16.12 C32.88 23.16 26.72 24.48 26.72 29.76 Z"/><path class="i" d="M17.48 37.68 H24.52"/></g><path class="gap i" d="M31.5 31.5 L42 42"/><path class="gap i" d="M42 31.5 L31.5 42"/><g data-part="mark"><path class="i" d="M31.5 31.5 L42 42"/><path class="i" d="M42 31.5 L31.5 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="bulb"><path d="M15.28 29.76 C15.28 24.48 9.12 23.16 9.12 16.12 A11.88 11.88 0 0 1 32.88 16.12 C32.88 23.16 26.72 24.48 26.72 29.76 Z" fill="#FFB81C" stroke="#FFB81C"/><path d="M17.48 37.68 H24.52" fill="none" stroke="#FFB81C"/></g><path d="M31.5 31.5 L42 42" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31.5 31.5 L42 42" fill="none" stroke="#FF5263"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {bulb: null, mark: null},
  motion: [{verb: "ring", part: "bulb", pivot: [21, 39], amp: 8, cycles: 1, tone: "none", sfx: "clink"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150}],
};
