// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "battery-off-simple",
  label: "Battery off simple",
  group: "Basic devices",
  story: "Battery drops, line strikes it out",
  color: "#84CC16",
  accent: "#FF5263",
  body: "plastic",
  size: 0.7,
  simple: "battery-off",
  line: `<g data-part="base"><path class="s" d="M22.25 13 L34.99 13.02 L35.71 13.15 L36.64 13.48 L37.28 13.84 L38.04 14.46 L38.66 15.22 L39.02 15.86 L39.35 16.79 L39.48 17.51 L39.49 30.25"/><path class="s" d="M25.75 35 L8.75 34.99 L8.02 34.9 L7.09 34.62 L6.22 34.16 L5.46 33.54 L4.84 32.78 L4.38 31.91 L4.1 30.98 L4 30 L4.02 17.51 L4.15 16.79 L4.38 16.09 L4.84 15.22 L5.3 14.64"/><path d="M44.5 21 L44.5 27"/><path d="M12.5 21.75 L12.5 27"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M9 13 H34.5 A5 5 0 0 1 39.5 18 V30 A5 5 0 0 1 34.5 35 H9 A5 5 0 0 1 4 30 V18 A5 5 0 0 1 9 13 Z"/><path class="i" d="M44.5 21 V27"/><path class="ko i" d="M12.5 21 V27"/><path class="ko i" d="M21.75 21 V27"/><path class="ko i" d="M31 21 V27"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M9 13 H34.5 A5 5 0 0 1 39.5 18 V30 A5 5 0 0 1 34.5 35 H9 A5 5 0 0 1 4 30 V18 A5 5 0 0 1 9 13 Z" fill="#84CC16" stroke="#84CC16"/><path d="M44.5 21 V27" fill="none" stroke="#84CC16"/><path d="M12.5 21 V27" fill="none" stroke="#fff"/><path d="M21.75 21 V27" fill="none" stroke="#fff"/><path d="M31 21 V27" fill="none" stroke="#fff"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.6, sfx: "touch", part: "base"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
