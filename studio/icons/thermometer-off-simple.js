// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "thermometer-off-simple",
  label: "Thermometer off simple",
  group: "Health actions",
  story: "Mercury climbs, line strikes it out",
  color: "#F0464E",
  accent: "#FFC83D",
  body: "glass",
  size: 0.2,
  simple: "thermometer-off",
  line: `<g data-part="base"><path class="s" d="M31.84 41.11 L31.15 41.82 L30.18 42.61 L29.35 43.16 L28.47 43.63 L27.31 44.09 L26.35 44.36 L25.12 44.57 L24.12 44.63 L22.88 44.57 L21.89 44.41 L20.93 44.17 L19.99 43.83 L19.09 43.4 L18.23 42.9 L17.23 42.15 L16.5 41.47 L15.83 40.73 L15.24 39.92 L14.62 38.84 L14.21 37.93 L13.9 36.99 L13.67 36.01 L13.54 35.02 L13.51 33.78 L13.59 32.78 L13.76 31.8 L14.03 30.84 L14.38 29.91 L14.83 29.02 L15.35 28.17 L16.12 27.18 L17 26.3 L17 26.05"/><path d="M17.74 8.37 L18.11 7.72 L18.71 6.92 L19.23 6.38 L19.81 5.9 L20.43 5.48 L21.09 5.13 L21.79 4.86 L22.76 4.61 L23.5 4.52 L24.25 4.5 L25 4.57 L25.97 4.78 L26.91 5.13 L27.57 5.48 L28.19 5.9 L28.95 6.55 L29.75 7.51 L30.26 8.37 L30.64 9.29 L30.93 10.5 L31 11.5 L31 21.86"/><circle class="pt" cx="24" cy="33.7" r="3.6"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M17 26.3 V11.5 A7 7 0 0 1 31 11.5 V26.3 A10.5 10.5 0 1 1 17 26.3 Z"/><circle class="ko pt" cx="24" cy="33.7" r="3.6"/><path class="ko i" d="M24 16.5 V33"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M17 26.3 V11.5 A7 7 0 0 1 31 11.5 V26.3 A10.5 10.5 0 1 1 17 26.3 Z" fill="#F0464E" stroke="#F0464E"/><circle cx="24" cy="33.7" r="3.6" fill="#fff"/><path d="M24 16.5 V33" fill="none" stroke="#fff"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, -2.4], hold: 50, sfx: "bubble", part: "base"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
