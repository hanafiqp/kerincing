// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "mouse-off-simple",
  label: "Mouse off simple",
  group: "Basic devices",
  story: "Mouse clicks, line strikes it out",
  color: "#4ADBA6",
  accent: "#FF5263",
  body: "plastic",
  size: 0.5,
  simple: "mouse-off",
  line: `<g data-part="base"><path class="s" d="M28.35 37.41 L27.63 38.1 L26.66 38.88 L25.61 39.54 L24.49 40.09 L23.55 40.44 L22.35 40.76 L21.12 40.95 L20.12 41 L19.13 40.97 L17.89 40.81 L16.68 40.51 L15.51 40.09 L14.39 39.54 L13.55 39.02 L12.75 38.42 L11.82 37.59 L11.16 36.85 L10.7 36.26 L10.28 35.64 L9.78 34.78 L9.36 33.87 L9.1 33.17 L8.89 32.46 L8.67 31.48 L8.57 30.74 L8.5 29.75 L8.5 17.75"/><path d="M15.2 6.05 L15.89 5.76 L16.82 5.45 L17.54 5.27 L18.52 5.1 L19.51 5.01 L20.25 5 L20.99 5.04 L21.97 5.17 L22.7 5.32 L23.65 5.59 L24.34 5.85 L25.24 6.26 L26.1 6.75 L26.72 7.17 L27.31 7.62 L28.04 8.28 L28.72 9 L29.19 9.58 L30 10.82 L30.65 12.16 L30.91 12.85 L31.18 13.8 L31.4 15.02 L31.49 16.01 L31.5 22.25"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M20 5 A11.5 11.5 0 0 1 31.5 16.5 V29.5 A11.5 11.5 0 0 1 8.5 29.5 V16.5 A11.5 11.5 0 0 1 20 5 Z"/><path class="ko i" d="M20 12.5 V18"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M20 5 A11.5 11.5 0 0 1 31.5 16.5 V29.5 A11.5 11.5 0 0 1 8.5 29.5 V16.5 A11.5 11.5 0 0 1 20 5 Z" fill="#4ADBA6" stroke="#4ADBA6"/><path d="M20 12.5 V18" fill="none" stroke="#fff"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.6, sfx: "touch", part: "base"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
