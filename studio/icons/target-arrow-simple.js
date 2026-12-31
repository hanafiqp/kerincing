// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "target-arrow-simple",
  label: "Target arrow simple",
  group: "Plans & scans",
  story: "Right in the middle",
  color: "#FF5263",
  accent: "#4A90FF",
  body: "wood",
  size: 0.6,
  simple: "target-arrow",
  line: `<g data-part="target"><path class="s" d="M35.8 28 A15.8 15.8 0 0 1 20 43.8 A15.8 15.8 0 0 1 4.2 28 A15.8 15.8 0 0 1 20 12.2 A15.8 15.8 0 0 1 35.8 28 Z"/><path class="s lt" d="M27.2 28 A7.2 7.2 0 0 1 20 35.2 A7.2 7.2 0 0 1 12.8 28 A7.2 7.2 0 0 1 20 20.8 A7.2 7.2 0 0 1 27.2 28 Z"/></g><g data-part="arrow"><path class="s" d="M32.5 15.5 V9.8 L38.2 4.2 L39.4 8.6 L43.8 9.8 L38.2 15.5 Z"/><path d="M20 28 L32.5 15.5"/></g>`,
  glyph: `<g data-part="target"><path class="b" d="M35.8 28 A15.8 15.8 0 0 1 20 43.8 A15.8 15.8 0 0 1 4.2 28 A15.8 15.8 0 0 1 20 12.2 A15.8 15.8 0 0 1 35.8 28 Z"/><path class="ko i" d="M27.2 28 A7.2 7.2 0 0 1 20 35.2 A7.2 7.2 0 0 1 12.8 28 A7.2 7.2 0 0 1 20 20.8 A7.2 7.2 0 0 1 27.2 28 Z"/></g><g data-part="arrow"><path class="gap b" d="M32.5 15.5 V9.8 L38.2 4.2 L39.4 8.6 L43.8 9.8 L38.2 15.5 Z"/><path class="b" d="M32.5 15.5 V9.8 L38.2 4.2 L39.4 8.6 L43.8 9.8 L38.2 15.5 Z"/><path class="ko i" d="M20 28 L32.5 15.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="target"><path d="M35.8 28 A15.8 15.8 0 0 1 20 43.8 A15.8 15.8 0 0 1 4.2 28 A15.8 15.8 0 0 1 20 12.2 A15.8 15.8 0 0 1 35.8 28 Z" fill="#FF5263" stroke="#FF5263"/><path d="M27.2 28 A7.2 7.2 0 0 1 20 35.2 A7.2 7.2 0 0 1 12.8 28 A7.2 7.2 0 0 1 20 20.8 A7.2 7.2 0 0 1 27.2 28 Z" fill="none" stroke="#fff"/></g><g data-part="arrow"><path d="M32.5 15.5 V9.8 L38.2 4.2 L39.4 8.6 L43.8 9.8 L38.2 15.5 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M32.5 15.5 V9.8 L38.2 4.2 L39.4 8.6 L43.8 9.8 L38.2 15.5 Z" fill="#FF5263" stroke="#FF5263"/><path d="M20 28 L32.5 15.5" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {target: null, arrow: null},
  motion: [{verb: "slide", part: "arrow", by: [2, -2], hold: 90, sfx: "knock"}],
};
