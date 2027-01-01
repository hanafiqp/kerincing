// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "coins-stack-off-simple",
  label: "Coins stack off simple",
  group: "Money states",
  story: "Coins stack, line strikes it out",
  color: "#FFBE2E",
  accent: "#FF5263",
  body: "metal",
  size: 0.2,
  simple: "coins-stack-off",
  line: `<g data-part="base"><path class="s" d="M21.44 30.54 L19.74 30.88 L18 31 L16.26 30.88 L14.56 30.54 L12.91 29.96 L11.36 29.17 L9.92 28.19 L8.81 27.19 L7.66 25.88 L6.7 24.43 L5.94 22.86 L5.4 21.2 L5.09 19.49 L5 18 L5.12 16.26 L5.46 14.56"/><path class="s" d="M14.56 5.46 L16.26 5.12 L18 5 L19.74 5.12 L21.44 5.46 L23.09 6.04 L24.64 6.83 L25.88 7.66 L27.19 8.81 L28.34 10.12 L29.3 11.57 L30.06 13.14 L30.54 14.56 L30.88 16.26 L31 18 L30.88 19.74 L30.54 21.44"/><path d="M36.86 18.95 L38.08 19.81 L39.19 20.81 L40.19 21.92 L40.91 22.93 L41.65 24.23 L42.23 25.61 L42.66 27.04 L42.91 28.51 L43 30 L42.91 31.49 L42.66 32.96 L42.52 33.44 M33.44 42.52 L32.96 42.66 L31.49 42.91 L30 43 L28.51 42.91 L27.04 42.66 L25.61 42.23 L24.46 41.76 L23.14 41.05 L21.92 40.19 L20.81 39.19 L19.81 38.08 L18.95 36.86"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M43 30 A13 13 0 0 1 30 43 A13 13 0 0 1 17 30 A13 13 0 0 1 30 17 A13 13 0 0 1 43 30 Z"/><path class="b" d="M31 18 A13 13 0 0 1 18 31 A13 13 0 0 1 5 18 A13 13 0 0 1 18 5 A13 13 0 0 1 31 18 Z"/><path class="gap b" d="M31 18 A13 13 0 0 1 18 31 A13 13 0 0 1 5 18 A13 13 0 0 1 18 5 A13 13 0 0 1 31 18 Z"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M43 30 A13 13 0 0 1 30 43 A13 13 0 0 1 17 30 A13 13 0 0 1 30 17 A13 13 0 0 1 43 30 Z" fill="#FFBE2E" stroke="#FFBE2E"/><path d="M31 18 A13 13 0 0 1 18 31 A13 13 0 0 1 5 18 A13 13 0 0 1 18 5 A13 13 0 0 1 31 18 Z" fill="#FFBE2E" stroke="#FFBE2E"/><path d="M31 18 A13 13 0 0 1 18 31 A13 13 0 0 1 5 18 A13 13 0 0 1 18 5 A13 13 0 0 1 31 18 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, -2], hold: 50, sfx: "coin", part: "base"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
