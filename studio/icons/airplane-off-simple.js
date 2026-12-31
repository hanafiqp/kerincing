// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "airplane-off-simple",
  label: "Airplane off simple",
  group: "Flights & bags",
  story: "Plane banks, line strikes it out",
  color: "#5B8CFF",
  accent: "#FF5263",
  body: "metal",
  size: 6,
  simple: "airplane-off",
  line: `<g data-part="base"><path class="s" d="M32.82 40.46 L32.82 43.4 L24 40.95 L15.18 43.4 L15.18 39.48 L19.79 35.76 L19.79 27.43 L4.89 31.35 L4.89 26.45 L13.62 21.28"/><path class="s" d="M19.79 11.99 L19.81 9.26 L19.88 8.48 L20.03 7.75 L20.23 7.05 L20.6 6.2 L21.06 5.46 L21.47 4.99 L22.1 4.48 L22.62 4.2 L23.38 3.96 L24 3.91 L24.62 3.96 L25.38 4.2 L25.9 4.48 L26.53 4.99 L27.06 5.64 L27.5 6.41 L27.91 7.51 L28.12 8.48 L28.21 9.79 L28.21 17.63 L43.11 26.45 L43.11 31.35 L37.58 29.9"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M24 3.91 C26.55 3.91 28.21 6.56 28.21 9.79 L28.21 17.63 L43.11 26.45 L43.11 31.35 L28.21 27.43 L28.21 35.76 L32.82 39.48 L32.82 43.4 L24 40.95 L15.18 43.4 L15.18 39.48 L19.79 35.76 L19.79 27.43 L4.89 31.35 L4.89 26.45 L19.79 17.63 L19.79 9.79 C19.79 6.56 21.45 3.91 24 3.91 Z"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M24 3.91 C26.55 3.91 28.21 6.56 28.21 9.79 L28.21 17.63 L43.11 26.45 L43.11 31.35 L28.21 27.43 L28.21 35.76 L32.82 39.48 L32.82 43.4 L24 40.95 L15.18 43.4 L15.18 39.48 L19.79 35.76 L19.79 27.43 L4.89 31.35 L4.89 26.45 L19.79 17.63 L19.79 9.79 C19.79 6.56 21.45 3.91 24 3.91 Z" fill="#5B8CFF" stroke="#5B8CFF"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", part: "base", pivot: [24, 24], amp: 3, cycles: 1, tone: "none", sfx: "jet"}, {verb: "pop", part: "mark", scale: 1.06, origin: "0% 0%", sfx: "off", delay: 150}],
};
