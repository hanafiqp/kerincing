// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "parking-sign-off-simple",
  label: "Parking sign off simple",
  group: "Building actions",
  story: "Sign sways, line strikes it out",
  color: "#4A90FF",
  accent: "#FF5263",
  body: "metal",
  size: 1.2,
  simple: "parking-sign-off",
  line: `<g data-part="base"><path class="s" d="M13.75 4.5 L34.75 4.51 L35.71 4.65 L36.64 4.98 L37.28 5.34 L38.04 5.96 L38.66 6.72 L39.12 7.59 L39.4 8.52 L39.49 9.25 L39.5 28.5 L39.45 29.23 L39.28 29.95"/><path d="M24.25 33.5 L13.01 33.48 L12.29 33.35 L11.36 33.02 L10.72 32.66 L9.96 32.04 L9.34 31.28 L8.98 30.64 L8.65 29.71 L8.52 28.99 L8.5 17.75"/><path d="M21.25 12 L25 12 L25.74 12.06 L26.23 12.17 L26.93 12.43 L27.58 12.79 L28.16 13.26 L28.66 13.82 L29.17 14.67 L29.43 15.37 L29.57 16.1 L29.57 17.1 L29.43 17.83 L29.17 18.53 L28.66 19.38"/><path d="M24 33.5 V43.5"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M13.5 4.5 H34.5 A5 5 0 0 1 39.5 9.5 V28.5 A5 5 0 0 1 34.5 33.5 H13.5 A5 5 0 0 1 8.5 28.5 V9.5 A5 5 0 0 1 13.5 4.5 Z"/><path class="i" d="M24 33.5 V43.5"/><path class="ko i" d="M20.5 26.5 V12 H25 A4.6 4.6 0 0 1 25 21.2 H20.5"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M13.5 4.5 H34.5 A5 5 0 0 1 39.5 9.5 V28.5 A5 5 0 0 1 34.5 33.5 H13.5 A5 5 0 0 1 8.5 28.5 V9.5 A5 5 0 0 1 13.5 4.5 Z" fill="#4A90FF" stroke="#4A90FF"/><path d="M24 33.5 V43.5" fill="none" stroke="#4A90FF"/><path d="M20.5 26.5 V12 H25 A4.6 4.6 0 0 1 25 21.2 H20.5" fill="none" stroke="#fff"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 5, cycles: 1, tone: "none", sfx: "clink", part: "base"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
