// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "line-chart-lock-simple",
  label: "Line chart lock simple",
  group: "Chart actions",
  story: "Line climbs, lock snaps",
  color: "#8B6CFF",
  body: "ui",
  size: 0.6,
  simple: "line-chart-lock",
  line: `<g data-part="base"><path class="liq" d="M5.16 5.56 L5.16 32.84 L5.27 33.82 L5.41 34.29 L5.71 34.97 L6.28 35.77 L7.01 36.43 L7.88 36.91 L8.58 37.13 L9.07 37.21 L22.55 37.24"/><path class="liq" d="M12.64 26.68 L19.24 18.76 L25.4 23.6 L35.96 10.84"/></g><g data-part="mark"><path class="liq" d="M31 34.5 H42 A2 2 0 0 1 44 36.5 V42.1 A2 2 0 0 1 42 44.1 H31 A2 2 0 0 1 29 42.1 V36.5 A2 2 0 0 1 31 34.5 Z"/><g data-part="shackle"><path class="liq" d="M32.2 34.5 V31.2 A4.3 4.3 0 0 1 40.8 31.2 V34.5"/></g></g>`,
  glyph: `<g data-part="base"><path class="i o" d="M5.16 5.56 V32.84 A4.4 4.4 0 0 0 9.56 37.24 H37.28"/><path class="i o" d="M12.64 26.68 L19.24 18.76 L25.4 23.6 L35.96 10.84"/></g><path class="gap b" d="M31 34.5 H42 A2 2 0 0 1 44 36.5 V42.1 A2 2 0 0 1 42 44.1 H31 A2 2 0 0 1 29 42.1 V36.5 A2 2 0 0 1 31 34.5 Z"/><path class="gap i" d="M32.2 34.5 V31.2 A4.3 4.3 0 0 1 40.8 31.2 V34.5"/><g data-part="mark"><path class="i o" d="M31 34.5 H42 A2 2 0 0 1 44 36.5 V42.1 A2 2 0 0 1 42 44.1 H31 A2 2 0 0 1 29 42.1 V36.5 A2 2 0 0 1 31 34.5 Z"/><g data-part="shackle"><path class="i o" d="M32.2 34.5 V31.2 A4.3 4.3 0 0 1 40.8 31.2 V34.5"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M5.16 5.56 V32.84 A4.4 4.4 0 0 0 9.56 37.24 H37.28" fill="none" stroke="#8B6CFF" stroke-width="4.8"/><path d="M12.64 26.68 L19.24 18.76 L25.4 23.6 L35.96 10.84" fill="none" stroke="#8B6CFF" stroke-width="4.8"/></g><path d="M31 34.5 H42 A2 2 0 0 1 44 36.5 V42.1 A2 2 0 0 1 42 44.1 H31 A2 2 0 0 1 29 42.1 V36.5 A2 2 0 0 1 31 34.5 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M32.2 34.5 V31.2 A4.3 4.3 0 0 1 40.8 31.2 V34.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31 34.5 H42 A2 2 0 0 1 44 36.5 V42.1 A2 2 0 0 1 42 44.1 H31 A2 2 0 0 1 29 42.1 V36.5 A2 2 0 0 1 31 34.5 Z" fill="none" stroke="#8B6CFF" stroke-width="4.8"/><g data-part="shackle"><path d="M32.2 34.5 V31.2 A4.3 4.3 0 0 1 40.8 31.2 V34.5" fill="none" stroke="#8B6CFF" stroke-width="4.8"/></g></g></g></svg>`,
  parts: {base: null, mark: null, shackle: "mark"},
  motion: [{verb: "slide", by: [0, -2], hold: 50, sfx: "rise", part: "base"}, {verb: "slide", part: "shackle", by: [0, -3], hold: 320, sfx: "latch", delay: 150}],
};
