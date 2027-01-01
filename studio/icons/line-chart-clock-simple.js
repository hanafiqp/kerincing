// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "line-chart-clock-simple",
  label: "Line chart clock simple",
  group: "Chart actions",
  story: "Line climbs, hands tick",
  color: "#8B6CFF",
  body: "ui",
  size: 0.6,
  simple: "line-chart-clock",
  line: `<g data-part="base"><path class="liq" d="M5.16 5.56 L5.16 32.84 L5.27 33.82 L5.6 34.75 L6.12 35.58 L6.82 36.28 L7.43 36.69 L7.88 36.91 L8.82 37.18 L9.56 37.24 L19.55 37.24"/><path class="liq" d="M12.64 26.68 L19.24 18.76 L24.82 23.15 M26.82 21.89 L35.96 10.84"/></g><g data-part="mark"><path class="liq" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><g data-part="hands"><path class="liq" d="M35 30.8 V35.4 L38 37.4"/></g></g>`,
  glyph: `<path class="gap b" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><path class="gap i" d="M35 30.8 V35.4 L38 37.4"/><g data-part="base"><path class="i o" d="M5.16 5.56 V32.84 A4.4 4.4 0 0 0 9.56 37.24 H37.28"/><path class="i o" d="M12.64 26.68 L19.24 18.76 L25.4 23.6 L35.96 10.84"/></g><g data-part="mark"><path class="i o" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><g data-part="hands"><path class="i o" d="M35 30.8 V35.4 L38 37.4"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M35 30.8 V35.4 L38 37.4" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="base"><path d="M5.16 5.56 V32.84 A4.4 4.4 0 0 0 9.56 37.24 H37.28" fill="none" stroke="#8B6CFF" stroke-width="4.8"/><path d="M12.64 26.68 L19.24 18.76 L25.4 23.6 L35.96 10.84" fill="none" stroke="#8B6CFF" stroke-width="4.8"/></g><g data-part="mark"><path d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z" fill="none" stroke="#8B6CFF" stroke-width="4.8"/><g data-part="hands"><path d="M35 30.8 V35.4 L38 37.4" fill="none" stroke="#8B6CFF" stroke-width="4.8"/></g></g></g></svg>`,
  parts: {base: null, mark: null, hands: "mark"},
  motion: [{verb: "slide", by: [0, -2], hold: 50, sfx: "rise", part: "base"}, {verb: "spin", part: "hands", pivot: [36.5, 36.5], style: "tick", step: 90, steps: 4, delay: 50}],
};
