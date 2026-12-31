// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bell-off-simple",
  label: "Bell off simple",
  group: "Alerts & status",
  story: "Bell swings, line strikes it out",
  color: "#FFB020",
  accent: "#FF5263",
  body: "metal",
  size: 0.8,
  simple: "bell-off",
  line: `<g data-part="bell"><path class="s" d="M39.15 30.01 L36.5 25 L36.48 17.29 L36.31 15.68 L35.96 14.14 L35.44 12.69 L34.75 11.34 L33.9 10.09 L32.91 8.97 L32.12 8.25 L31.25 7.61 L30.32 7.04 L29.53 6.65 L28.48 6.23 L27.38 5.9 L26.22 5.67 L25.25 5.55 L24 5.5 L22.99 5.53 L21.78 5.67 L20.62 5.9 L19.73 6.16 L18.68 6.56 L17.68 7.04 L16.75 7.61"/><g data-part="clapper"><path class="s" d="M19 40 C20 41.8 21.8 42.8 24 42.8 C26.2 42.8 28 41.8 29 40"/></g><path d="M11.5 20.75 L11.5 25 L7 33.5 L24.25 33.5"/></g><g data-part="mark"><path class="liq" d="M6 6 L42 42"/></g>`,
  glyph: `<g data-part="bell"><path class="b" d="M24 5.5 C16.5 5.5 11.5 11 11.5 18 L11.5 25 L7 33.5 L41 33.5 L36.5 25 L36.5 18 C36.5 11 31.5 5.5 24 5.5 Z"/><g data-part="clapper"><path class="b" d="M19 40 C20 41.8 21.8 42.8 24 42.8 C26.2 42.8 28 41.8 29 40 Z"/></g></g><path class="gap i" d="M6 6 L42 42"/><g data-part="mark"><path class="i" d="M6 6 L42 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="bell"><path d="M24 5.5 C16.5 5.5 11.5 11 11.5 18 L11.5 25 L7 33.5 L41 33.5 L36.5 25 L36.5 18 C36.5 11 31.5 5.5 24 5.5 Z" fill="#FFB020" stroke="#FFB020"/><g data-part="clapper"><path d="M19 40 C20 41.8 21.8 42.8 24 42.8 C26.2 42.8 28 41.8 29 40 Z" fill="#FFB020" stroke="#FFB020"/></g></g><path d="M6 6 L42 42" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6 6 L42 42" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {bell: null, clapper: "bell", mark: null},
  motion: [{verb: "ring", part: "bell", pivot: [24, 7], amp: 6, cycles: 2, tone: "bell", pitch: 1180}, {verb: "pop", part: "mark", scale: 1.08, sfx: "off", delay: 150}],
};
