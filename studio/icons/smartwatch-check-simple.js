// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "smartwatch-check-simple",
  label: "Smartwatch check simple",
  group: "Device actions",
  story: "Watch taps the wrist, check lands",
  color: "#FF8A3D",
  accent: "#2FC274",
  body: "glass",
  size: 0.3,
  simple: "smartwatch-check",
  line: `<g data-part="base"><path class="s n" d="M23 35 L14.5 35 L13.08 34.81 L11.75 34.26 L10.96 33.71 L9.99 32.65 L9.52 31.82 L9.08 30.46 L9 29.5 L9.02 17.02 L9.33 15.62 L9.99 14.35 L10.61 13.61 L11.75 12.74 L12.62 12.33 L14.02 12.02 L26.98 12.02 L28.38 12.33 L29.25 12.74 L30.39 13.61 L31.26 14.75 L31.81 16.08 L32 17.5 L32 29.5 L31.81 30.92 L31.56 30.98 L30.66 30.71 L29.37 30.62 L27.68 30.87 L26.9 31.17 L25.8 31.78 L24.6 32.91 L24.1 33.57 L23.57 34.67 Z"/><path d="M23.25 35 L14.5 35 L13.76 34.95 L13.28 34.86 L12.8 34.73 L12.11 34.46 L11.47 34.09 L11.07 33.8 L10.7 33.48 L10.2 32.93 L9.91 32.53 L9.54 31.89 L9.2 30.96 L9.05 30.24 L9.01 29.75 L9 17.5 L9.05 16.76 L9.2 16.04 L9.44 15.34 L9.66 14.89 L10.05 14.27 L10.36 13.88 L10.88 13.36 L11.47 12.91 L12.11 12.54 L13.04 12.2 L13.52 12.09 L14.25 12.01 L26.75 12.01 L27.72 12.14 L28.66 12.44 L29.53 12.91 L30.3 13.52 L30.95 14.27 L31.46 15.11 L31.8 16.04 L31.98 17.01 L32 29.5 L31.95 30.24 L31.8 30.96"/><path d="M14 12 L15.5 5 L25.5 5 L27 12 M14 35 L15.5 42 L25.25 42"/></g><g data-part="mark"><path class="liq" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M14.5 12 H26.5 A5.5 5.5 0 0 1 32 17.5 V29.5 A5.5 5.5 0 0 1 26.5 35 H14.5 A5.5 5.5 0 0 1 9 29.5 V17.5 A5.5 5.5 0 0 1 14.5 12 Z"/><path class="i" d="M14 12 L15.5 5 H25.5 L27 12"/><path class="i" d="M14 35 L15.5 42 H25.5 L27 35"/></g><path class="gap i" d="M29.5 37 L34.5 42 L43.5 31.5"/><g data-part="mark"><path class="i" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M14.5 12 H26.5 A5.5 5.5 0 0 1 32 17.5 V29.5 A5.5 5.5 0 0 1 26.5 35 H14.5 A5.5 5.5 0 0 1 9 29.5 V17.5 A5.5 5.5 0 0 1 14.5 12 Z" fill="#FF8A3D" stroke="#FF8A3D"/><path d="M14 12 L15.5 5 H25.5 L27 12" fill="none" stroke="#FF8A3D"/><path d="M14 35 L15.5 42 H25.5 L27 35" fill="none" stroke="#FF8A3D"/></g><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#2FC274"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.8, sfx: "beep", part: "base"}, {verb: "pop", part: "mark", scale: 1.35, sfx: "success", delay: 150}],
};
