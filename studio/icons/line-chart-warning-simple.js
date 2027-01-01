// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "line-chart-warning-simple",
  label: "Line chart warning simple",
  group: "Chart actions",
  story: "Line climbs, warning wobbles",
  color: "#8B6CFF",
  body: "ui",
  size: 0.6,
  simple: "line-chart-warning",
  line: `<g data-part="base"><path class="liq" d="M5.16 5.56 L5.17 33.09 L5.27 33.82 L5.41 34.29 L5.71 34.97 L6.12 35.58 L6.63 36.12 L7.43 36.69 L8.34 37.07 L9.31 37.23 L30.04 37.24"/><path class="liq" d="M12.64 26.68 L19.24 18.76 L25.4 23.6 L35.96 10.84"/></g><g data-part="mark"><path class="liq" d="M36.5 28.2 V37"/><circle class="pt" cx="36.5" cy="43.4" r="2.5"/></g>`,
  glyph: `<g data-part="base"><path class="i o" d="M5.16 5.56 V32.84 A4.4 4.4 0 0 0 9.56 37.24 H37.28"/><path class="i o" d="M12.64 26.68 L19.24 18.76 L25.4 23.6 L35.96 10.84"/></g><path class="gap i" d="M36.5 28.2 V37"/><path class="gap b" d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z"/><g data-part="mark"><path class="i o" d="M36.5 28.2 V37"/><circle class="pt" cx="36.5" cy="43.4" r="2.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M5.16 5.56 V32.84 A4.4 4.4 0 0 0 9.56 37.24 H37.28" fill="none" stroke="#8B6CFF" stroke-width="4.8"/><path d="M12.64 26.68 L19.24 18.76 L25.4 23.6 L35.96 10.84" fill="none" stroke="#8B6CFF" stroke-width="4.8"/></g><path d="M36.5 28.2 V37" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28.2 V37" fill="none" stroke="#8B6CFF" stroke-width="4.8"/><circle cx="36.5" cy="43.4" r="2.5" fill="#8B6CFF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, -2], hold: 50, sfx: "rise", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], amp: 15, cycles: 3, tone: "none", sfx: "alert", delay: 150}],
};
