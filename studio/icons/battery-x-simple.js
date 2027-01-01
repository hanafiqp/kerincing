// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "battery-x-simple",
  label: "Battery x simple",
  group: "Device states",
  story: "Cells fill up, x shakes no",
  color: "#84CC16",
  accent: "#FF5263",
  body: "metal",
  size: 0.3,
  simple: "battery-x",
  line: `<g data-part="base"><path class="s n" d="M25.75 28.48 L7.8 28.48 L7.31 28.45 L6.35 28.23 L5.46 27.81 L5.06 27.52 L4.36 26.82 L3.84 25.99 L3.51 25.06 L3.4 24.08 L3.43 13.03 L3.51 12.54 L3.84 11.61 L4.07 11.18 L4.69 10.41 L5.06 10.08 L5.89 9.56 L6.82 9.23 L7.8 9.12 L30.24 9.12 L30.73 9.15 L31.69 9.37 L32.58 9.79 L32.98 10.08 L33.35 10.41 L33.97 11.18 L34.39 12.07 L34.61 13.03 L34.64 24.08 L34.61 24.57 L34.39 25.53 L34.09 25.67 L32.92 25.27 L32.12 25.14 L30.91 25.14 L29.77 25.43 L28.27 25.99 L27.67 26.49 L27.31 26.69 L26.48 27.54 L26.04 28.2 Z"/><path d="M25.75 28.48 L7.55 28.47 L6.58 28.31 L5.89 28.04 L5.25 27.67 L4.69 27.19 L4.21 26.63 L3.84 25.99 L3.57 25.3 L3.43 24.57 L3.43 13.03 L3.51 12.54 L3.73 11.84 L3.95 11.39 L4.36 10.78 L4.69 10.41 L5.25 9.93 L5.89 9.56 L6.35 9.37 L7.06 9.18 L7.8 9.12 L30.24 9.12 L30.73 9.15 L31.46 9.29 L32.37 9.67 L33.17 10.24 L33.83 10.97 L34.09 11.39 L34.39 12.07 L34.61 13.03 L34.64 24.08 L34.58 24.82 L34.39 25.53 M39.04 16.16 L39.04 21.44"/><path d="M10.88 16.16 V21.44"/><path d="M19.02 16.16 V21.44"/><path d="M27.16 16.16 V21.44"/></g><g data-part="mark"><path class="liq" d="M31.5 31.5 L42 42 M42 31.5 L31.5 42"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M7.8 9.12 H30.24 A4.4 4.4 0 0 1 34.64 13.52 V24.08 A4.4 4.4 0 0 1 30.24 28.48 H7.8 A4.4 4.4 0 0 1 3.4 24.08 V13.52 A4.4 4.4 0 0 1 7.8 9.12 Z"/><path class="i" d="M39.04 16.16 V21.44"/><path class="ko i" d="M10.88 16.16 V21.44"/><path class="ko i" d="M19.02 16.16 V21.44"/><path class="ko i" d="M27.16 16.16 V21.44"/></g><path class="gap i" d="M31.5 31.5 L42 42"/><path class="gap i" d="M42 31.5 L31.5 42"/><g data-part="mark"><path class="i" d="M31.5 31.5 L42 42"/><path class="i" d="M42 31.5 L31.5 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M7.8 9.12 H30.24 A4.4 4.4 0 0 1 34.64 13.52 V24.08 A4.4 4.4 0 0 1 30.24 28.48 H7.8 A4.4 4.4 0 0 1 3.4 24.08 V13.52 A4.4 4.4 0 0 1 7.8 9.12 Z" fill="#84CC16" stroke="#84CC16"/><path d="M39.04 16.16 V21.44" fill="none" stroke="#84CC16"/><path d="M10.88 16.16 V21.44" fill="none" stroke="#fff"/><path d="M19.02 16.16 V21.44" fill="none" stroke="#fff"/><path d="M27.16 16.16 V21.44" fill="none" stroke="#fff"/></g><path d="M31.5 31.5 L42 42" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31.5 31.5 L42 42" fill="none" stroke="#FF5263"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, 2], hold: 50, sfx: "charge", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150}],
};
