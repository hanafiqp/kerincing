// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "zap-off-simple",
  label: "Zap off simple",
  group: "Basic tools",
  story: "Bolt jolts, line strikes it out",
  color: "#FFB81C",
  accent: "#FF5263",
  body: "ui",
  size: 0.8,
  simple: "zap-off",
  line: `<g data-part="bolt"><path d="M12.93 22.13 L8.5 27.5 L18.25 27.5 M21.67 30.94 L20.5 43 L26.52 35.72 M34.91 25.56 L39.5 20 L29.25 20 M26.29 17.05 L27.5 4.5 L21.32 11.97"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="bolt"><path class="b" d="M27.5 4.5 L8.5 27.5 H22 L20.5 43 L39.5 20 H26 Z"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="bolt"><path d="M27.5 4.5 L8.5 27.5 H22 L20.5 43 L39.5 20 H26 Z" fill="#FFB81C" stroke="#FFB81C"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {bolt: null, mark: null},
  motion: [{verb: "slide", part: "bolt", by: [0, 3], hold: 30, sfx: "touch"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
