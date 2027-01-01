// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "speaker-off-simple",
  label: "Speaker off simple",
  group: "Device actions",
  story: "Cone thumps, line strikes it out",
  color: "#F5B000",
  accent: "#FF5263",
  body: "wood",
  size: 0.9,
  simple: "speaker-off",
  line: `<g data-part="base"><path class="s" d="M34.25 43.49 L13.75 43.49 L13.02 43.4 L12.09 43.12 L11.22 42.66 L10.46 42.04 L9.84 41.28 L9.48 40.64 L9.15 39.71 L9.01 38.75 L9 18.25"/><path class="s" d="M13.75 4.51 L34.25 4.51 L35.21 4.65 L36.14 4.98 L36.78 5.34 L37.54 5.96 L38.16 6.72 L38.62 7.59 L38.9 8.52 L38.99 9.25 L39 29.75"/><circle class="pt" cx="24" cy="13.5" r="2.8"/><path d="M26.87 35.93 L25.7 36.3 L24.74 36.46 L23.75 36.5 L22.54 36.36 L21.36 36.02 L20.46 35.61 L19.63 35.1 L18.7 34.3 L18.05 33.57 L17.39 32.54 L16.98 31.64 L16.64 30.46 L16.5 29.25 L16.54 28.26 L16.76 27.06 L17.07 26.13"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M14 4.5 H34 A5 5 0 0 1 39 9.5 V38.5 A5 5 0 0 1 34 43.5 H14 A5 5 0 0 1 9 38.5 V9.5 A5 5 0 0 1 14 4.5 Z"/><circle class="ko pt" cx="24" cy="13.5" r="2.8"/><path class="ko i" d="M31.5 29 A7.5 7.5 0 0 1 24 36.5 A7.5 7.5 0 0 1 16.5 29 A7.5 7.5 0 0 1 24 21.5 A7.5 7.5 0 0 1 31.5 29 Z"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M14 4.5 H34 A5 5 0 0 1 39 9.5 V38.5 A5 5 0 0 1 34 43.5 H14 A5 5 0 0 1 9 38.5 V9.5 A5 5 0 0 1 14 4.5 Z" fill="#F5B000" stroke="#F5B000"/><circle cx="24" cy="13.5" r="2.8" fill="#fff"/><path d="M31.5 29 A7.5 7.5 0 0 1 24 36.5 A7.5 7.5 0 0 1 16.5 29 A7.5 7.5 0 0 1 24 21.5 A7.5 7.5 0 0 1 31.5 29 Z" fill="none" stroke="#fff"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.6, sfx: "boot", part: "base"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
