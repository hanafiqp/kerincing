// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "stopwatch-off-simple",
  label: "Stopwatch off simple",
  group: "Clocks & alarms",
  story: "Button clicks, line strikes it out",
  color: "#FF8A3D",
  accent: "#FF5263",
  body: "metal",
  size: 0.2,
  simple: "stopwatch-off",
  line: `<g data-part="base"><path class="s" d="M31.36 40.57 L30.25 41.14 L29.1 41.6 L27.92 41.98 L26.71 42.25 L25.49 42.43 L24.25 42.5 L23.01 42.47 L21.78 42.33 L20.56 42.1 L19.36 41.77 L18.2 41.33 L17.3 40.92 L16.22 40.32 L15.18 39.64 L14.21 38.87 L13.31 38.02 L12.63 37.29 L11.86 36.32 L11.18 35.28 L10.58 34.2 L10.07 33.07 L9.66 31.9 L9.35 30.7 L9.13 29.48 L9.02 28.24 L9.01 27 L9.1 25.77 L9.29 24.54 L9.59 23.34 L9.98 22.16 L10.36 21.25 L10.93 20.14"/><path d="M21.78 12.67 L23.5 12.51 L25.24 12.55 L26.96 12.79 L28.64 13.23 L30.25 13.86 L31.78 14.68 L33.21 15.66 L34.52 16.81 L35.68 18.09 L36.69 19.5 L37.53 21.02 L38.19 22.63 L38.48 23.58 L38.71 24.54 L38.95 26.26 L38.99 28 L38.83 29.72"/><path d="M24 12.5 V5.5 M18.5 5.5 H29.5"/><path d="M35 16.5 L38 13.5"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M39 27.5 A15 15 0 0 1 24 42.5 A15 15 0 0 1 9 27.5 A15 15 0 0 1 24 12.5 A15 15 0 0 1 39 27.5 Z"/><path class="i" d="M24 12.5 V5.5"/><path class="i" d="M18.5 5.5 H29.5"/><path class="i" d="M35 16.5 L38 13.5"/><path class="ko i" d="M24 27.5 V19"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M39 27.5 A15 15 0 0 1 24 42.5 A15 15 0 0 1 9 27.5 A15 15 0 0 1 24 12.5 A15 15 0 0 1 39 27.5 Z" fill="#FF8A3D" stroke="#FF8A3D"/><path d="M24 12.5 V5.5" fill="none" stroke="#FF8A3D"/><path d="M18.5 5.5 H29.5" fill="none" stroke="#FF8A3D"/><path d="M35 16.5 L38 13.5" fill="none" stroke="#FF8A3D"/><path d="M24 27.5 V19" fill="none" stroke="#fff"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.8, sfx: "click", part: "base"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
