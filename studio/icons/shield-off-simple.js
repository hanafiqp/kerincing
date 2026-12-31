// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "shield-off-simple",
  label: "Shield off simple",
  group: "Access",
  story: "Shield takes a hit, line strikes it out",
  color: "#6C8CFF",
  accent: "#FF5263",
  body: "metal",
  size: 1.5,
  simple: "shield-off",
  line: `<g data-part="shield"><path class="s" d="M30.5 39.73 L29.15 40.65 L27.51 41.6 L25.79 42.46 L24 43.2 L22.65 42.65 L21.34 42.04 L20.07 41.38 L18.85 40.65 L17.69 39.87 L16.57 39.03 L15.52 38.14 L14.69 37.36 L13.75 36.37 L13.02 35.5 L12.2 34.42 L11.58 33.47 L10.9 32.3 L10.39 31.28 L9.85 30.02 L9.47 28.93 L9.15 27.8 L8.89 26.65 L8.59 24.5 L8.5 22.75 L8.5 17.75"/><path class="s" d="M16.6 7.52 L24 4.8 L39.5 10.5 L39.5 22.5 L39.47 23.76 L39.36 24.98 L39.15 26.42 L38.85 27.8 L38.46 29.15"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="shield"><path class="b" d="M24 4.8 L39.5 10.5 V22.5 C39.5 32.5 33 39.8 24 43.2 C15 39.8 8.5 32.5 8.5 22.5 V10.5 Z"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="shield"><path d="M24 4.8 L39.5 10.5 V22.5 C39.5 32.5 33 39.8 24 43.2 C15 39.8 8.5 32.5 8.5 22.5 V10.5 Z" fill="#6C8CFF" stroke="#6C8CFF"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {shield: null, mark: null},
  motion: [{verb: "press", part: "shield", depth: 2, sfx: "clink"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
