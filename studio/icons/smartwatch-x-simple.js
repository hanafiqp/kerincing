// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "smartwatch-x-simple",
  label: "Smartwatch x simple",
  group: "Device actions",
  story: "Watch taps the wrist, x shakes no",
  color: "#FF8A3D",
  accent: "#FF5263",
  body: "glass",
  size: 0.3,
  simple: "smartwatch-x",
  line: `<g data-part="base"><path class="s n" d="M26 35 L14.5 35 L13.08 34.81 L11.75 34.26 L10.61 33.39 L9.74 32.25 L9.19 30.92 L9 29.5 L9.02 17.02 L9.19 16.08 L9.52 15.18 L9.99 14.35 L10.61 13.61 L11.35 12.99 L12.18 12.52 L13.08 12.19 L14.02 12.02 L26.5 12 L27.46 12.08 L28.82 12.52 L30.04 13.29 L31.01 14.35 L31.67 15.62 L31.92 16.54 L32 17.5 L32 25 L31.51 25.18 L30.91 25.14 L30.34 25.21 L29.25 25.53 L28.23 26.02 L27.31 26.68 L26.52 27.49 L25.95 28.48 L25.28 30.02 L25.13 31.16 L25.17 32.31 L25.29 32.88 L25.42 33.44 L25.88 34.52 Z"/><path d="M26 35 L14.5 35 L13.76 34.95 L12.8 34.73 L12.34 34.56 L11.68 34.22 L10.88 33.64 L10.2 32.93 L9.66 32.11 L9.35 31.43 L9.14 30.72 L9.01 29.75 L9.01 17.25 L9.09 16.52 L9.27 15.8 L9.54 15.11 L9.78 14.68 L10.05 14.27 L10.52 13.7 L11.07 13.2 L11.68 12.78 L12.11 12.54 L12.8 12.27 L13.52 12.09 L14.01 12.02 L26.75 12.01 L27.48 12.09 L27.96 12.2 L28.89 12.54 L29.53 12.91 L29.93 13.2 L30.3 13.52 L30.8 14.07 L31.22 14.68 L31.46 15.11 L31.73 15.8 L31.86 16.28 L31.95 16.76 L32 17.5 L32 25"/><path d="M14 12 L15.5 5 L25.5 5 L27 12 M14 35 L15.5 42 L25 42 M26.33 38.14 L26.79 35.97"/></g><g data-part="mark"><path class="liq" d="M31.5 31.5 L42 42 M42 31.5 L31.5 42"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M14.5 12 H26.5 A5.5 5.5 0 0 1 32 17.5 V29.5 A5.5 5.5 0 0 1 26.5 35 H14.5 A5.5 5.5 0 0 1 9 29.5 V17.5 A5.5 5.5 0 0 1 14.5 12 Z"/><path class="i" d="M14 12 L15.5 5 H25.5 L27 12"/><path class="i" d="M14 35 L15.5 42 H25.5 L27 35"/></g><path class="gap i" d="M31.5 31.5 L42 42"/><path class="gap i" d="M42 31.5 L31.5 42"/><g data-part="mark"><path class="i" d="M31.5 31.5 L42 42"/><path class="i" d="M42 31.5 L31.5 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M14.5 12 H26.5 A5.5 5.5 0 0 1 32 17.5 V29.5 A5.5 5.5 0 0 1 26.5 35 H14.5 A5.5 5.5 0 0 1 9 29.5 V17.5 A5.5 5.5 0 0 1 14.5 12 Z" fill="#FF8A3D" stroke="#FF8A3D"/><path d="M14 12 L15.5 5 H25.5 L27 12" fill="none" stroke="#FF8A3D"/><path d="M14 35 L15.5 42 H25.5 L27 35" fill="none" stroke="#FF8A3D"/></g><path d="M31.5 31.5 L42 42" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31.5 31.5 L42 42" fill="none" stroke="#FF5263"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.8, sfx: "beep", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150}],
};
