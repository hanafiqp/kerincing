// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "battery-charging-simple",
  label: "Battery charging simple",
  group: "Basic devices",
  story: "Bolt jumps in",
  color: "#16B8C4",
  body: "plastic",
  size: 0.7,
  simple: "battery-charging",
  line: `<g data-part="case"><path class="s" d="M29 13 L34.75 13.01 L35.71 13.15 L36.64 13.48 L37.28 13.84 L37.67 14.13 L38.2 14.64 L38.66 15.22 L38.91 15.64 L39.21 16.32 L39.4 17.02 L39.49 17.75 L39.49 30.25 L39.35 31.21 L39.12 31.91 L38.91 32.36 L38.37 33.17 L37.67 33.87 L36.86 34.41 L35.95 34.78 L35.48 34.9 L34.75 34.99 L29.75 35"/><path class="s" d="M14.75 35 L8.75 34.99 L7.79 34.85 L6.86 34.52 L6.22 34.16 L5.64 33.7 L5.3 33.36 L4.84 32.78 L4.48 32.14 L4.22 31.45 L4.05 30.73 L4 30 L4.01 17.75 L4.1 17.02 L4.22 16.55 L4.38 16.09 L4.71 15.43 L5.3 14.64 L6.02 13.98 L6.86 13.48 L7.79 13.15 L8.51 13.02 L9 13 L14.25 13"/><path d="M44.5 21 L44.5 27"/></g><g data-part="cell1"><path d="M24.5 7.5 L15.5 25 H28 L19 40.5"/></g>`,
  glyph: `<g data-part="case"><path class="b" d="M9 13 H34.5 A5 5 0 0 1 39.5 18 V30 A5 5 0 0 1 34.5 35 H9 A5 5 0 0 1 4 30 V18 A5 5 0 0 1 9 13 Z"/><path class="i" d="M44.5 21 V27"/><path class="gap i" d="M24.5 7.5 L15.5 25 H28 L19 40.5"/></g><g data-part="cell1"><path class="i" d="M24.5 7.5 L15.5 25 H28 L19 40.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="case"><path d="M9 13 H34.5 A5 5 0 0 1 39.5 18 V30 A5 5 0 0 1 34.5 35 H9 A5 5 0 0 1 4 30 V18 A5 5 0 0 1 9 13 Z" fill="#16B8C4" stroke="#16B8C4"/><path d="M44.5 21 V27" fill="none" stroke="#16B8C4"/><path d="M24.5 7.5 L15.5 25 H28 L19 40.5" fill="none" stroke="#fff" stroke-width="8.8"/></g><g data-part="cell1"><path d="M24.5 7.5 L15.5 25 H28 L19 40.5" fill="none" stroke="#16B8C4"/></g></g></svg>`,
  parts: {case: null, cell1: null},
  motion: [{verb: "press", part: "case", depth: 1.4, sfx: "none"}, {verb: "pop", part: "cell1", scale: 1.25, origin: "50% 50%", delay: 90, sfx: "charge"}],
};
