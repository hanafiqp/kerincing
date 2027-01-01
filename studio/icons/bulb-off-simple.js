// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bulb-off-simple",
  label: "Bulb off simple",
  group: "Basic tools",
  story: "Bulb swings, line strikes it out",
  color: "#FFB81C",
  accent: "#FF5263",
  body: "glass",
  size: 0.5,
  simple: "bulb-off",
  line: `<g data-part="bulb"><path class="s" d="M16.27 6.93 L17.11 6.39 L18.21 5.81 L19.36 5.32 L20.55 4.95 L21.77 4.69 L22.75 4.56 L24 4.5 L25.25 4.56 L26.48 4.73 L27.45 4.95 L28.64 5.32 L29.79 5.81 L30.89 6.39 L31.94 7.08 L32.72 7.69 L33.63 8.54 L34.47 9.47 L35.21 10.47 L35.85 11.54 L36.3 12.43 L36.76 13.59 L37.11 14.79 L37.35 16.01 L37.46 17 L37.5 18.28 L37.43 19.35 L37.28 20.34 L36.99 21.47 L36.61 22.51 L36.14 23.47 L35.5 24.53 L34.8 25.5"/><path d="M24.25 33.5 L17.5 33.5 L17.45 32.68 L17.28 31.73 L17.06 31.02 L16.69 30.19 L16.24 29.4 L15.72 28.64 L13.2 25.5 L12.61 24.69 L12.06 23.83 L11.57 22.91 L11.15 21.9 L10.82 20.8 L10.63 19.85 M20 42.5 L28 42.5"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="bulb"><path class="b" d="M17.5 33.5 C17.5 27.5 10.5 26 10.5 18 A13.5 13.5 0 0 1 37.5 18 C37.5 26 30.5 27.5 30.5 33.5 Z"/><path class="i" d="M20 42.5 H28"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="bulb"><path d="M17.5 33.5 C17.5 27.5 10.5 26 10.5 18 A13.5 13.5 0 0 1 37.5 18 C37.5 26 30.5 27.5 30.5 33.5 Z" fill="#FFB81C" stroke="#FFB81C"/><path d="M20 42.5 H28" fill="none" stroke="#FFB81C"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {bulb: null, mark: null},
  motion: [{verb: "ring", part: "bulb", pivot: [24, 44], amp: 8, cycles: 1, tone: "none", sfx: "touch"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
