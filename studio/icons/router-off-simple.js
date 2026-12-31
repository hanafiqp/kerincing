// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "router-off-simple",
  label: "Router off simple",
  group: "Basic devices",
  story: "Lights go out, line strikes it out",
  color: "#DB2777",
  accent: "#FFC83D",
  body: "plastic",
  size: 0.9,
  simple: "router-off",
  line: `<g data-part="base"><path class="s" d="M32.75 42 L8.76 41.99 L8.04 41.88 L7.36 41.65 L6.73 41.29 L6.17 40.83 L5.71 40.27 L5.26 39.42 L5.07 38.72 L5 38 L5.03 31.52 L5.18 30.81 L5.35 30.36 L5.71 29.73 L6.17 29.17 L6.73 28.71 L7.14 28.46 L7.81 28.18 L8.52 28.03 L18.75 28"/><path d="M37.25 28 L39.24 28.01 L39.96 28.12 L40.86 28.46 L41.27 28.71 L41.83 29.17 L42.15 29.53 L42.54 30.14 L42.88 31.04 L42.99 31.76 L43 33.75"/><circle class="pt" cx="14" cy="35" r="2.4"/><circle class="pt" cx="22" cy="35" r="2.4"/><path d="M22.04 12.95 L23.26 12.75 L24.25 12.72 L25.23 12.81 L26.43 13.08 L27.58 13.51 L28.45 13.98 L29.26 14.55 L30 15.2"/><path d="M15.19 5.98 L16.26 5.36 L17.61 4.72 L18.77 4.29 L20.19 3.88 L21.65 3.6 L23.13 3.46 L24.37 3.44 L25.85 3.54 L27.32 3.77 L28.52 4.07 L29.93 4.54 L31.07 5.03 L32.17 5.6 L33.43 6.39 L34.61 7.29 L35.7 8.3"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M9 28 H39 A4 4 0 0 1 43 32 V38 A4 4 0 0 1 39 42 H9 A4 4 0 0 1 5 38 V32 A4 4 0 0 1 9 28 Z"/><path class="i" d="M24 28 V21.5"/><path class="i" d="M18 15.2 A8.5 8.5 0 0 1 30 15.2"/><path class="i" d="M12.3 8.3 A16.5 16.5 0 0 1 35.7 8.3"/><circle class="ko pt" cx="14" cy="35" r="2.4"/><circle class="ko pt" cx="22" cy="35" r="2.4"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M9 28 H39 A4 4 0 0 1 43 32 V38 A4 4 0 0 1 39 42 H9 A4 4 0 0 1 5 38 V32 A4 4 0 0 1 9 28 Z" fill="#DB2777" stroke="#DB2777"/><path d="M24 28 V21.5" fill="none" stroke="#DB2777"/><path d="M18 15.2 A8.5 8.5 0 0 1 30 15.2" fill="none" stroke="#DB2777"/><path d="M12.3 8.3 A16.5 16.5 0 0 1 35.7 8.3" fill="none" stroke="#DB2777"/><circle cx="14" cy="35" r="2.4" fill="#fff"/><circle cx="22" cy="35" r="2.4" fill="#fff"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.6, sfx: "touch", part: "base"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
