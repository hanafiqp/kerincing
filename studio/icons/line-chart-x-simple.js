// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "line-chart-x-simple",
  label: "Line chart x simple",
  group: "Chart actions",
  story: "Line climbs, x shakes no",
  color: "#8B6CFF",
  body: "ui",
  size: 0.6,
  simple: "line-chart-x",
  line: `<g data-part="base"><path class="liq" d="M5.16 5.56 L5.16 32.84 L5.22 33.58 L5.41 34.29 L5.6 34.75 L5.97 35.39 L6.63 36.12 L7.43 36.69 L8.34 37.07 L9.07 37.21 L27.04 37.24"/><path class="liq" d="M12.64 26.68 L19.24 18.76 L25.4 23.6 L35.96 10.84"/></g><g data-part="mark"><path class="liq" d="M31.5 31.5 L42 42 M42 31.5 L31.5 42"/></g>`,
  glyph: `<path class="gap i" d="M31.5 31.5 L42 42"/><path class="gap i" d="M42 31.5 L31.5 42"/><g data-part="base"><path class="i o" d="M5.16 5.56 V32.84 A4.4 4.4 0 0 0 9.56 37.24 H37.28"/><path class="i o" d="M12.64 26.68 L19.24 18.76 L25.4 23.6 L35.96 10.84"/></g><g data-part="mark"><path class="i o" d="M31.5 31.5 L42 42"/><path class="i o" d="M42 31.5 L31.5 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M31.5 31.5 L42 42" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="base"><path d="M5.16 5.56 V32.84 A4.4 4.4 0 0 0 9.56 37.24 H37.28" fill="none" stroke="#8B6CFF" stroke-width="4.8"/><path d="M12.64 26.68 L19.24 18.76 L25.4 23.6 L35.96 10.84" fill="none" stroke="#8B6CFF" stroke-width="4.8"/></g><g data-part="mark"><path d="M31.5 31.5 L42 42" fill="none" stroke="#8B6CFF" stroke-width="4.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#8B6CFF" stroke-width="4.8"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, -2], hold: 50, sfx: "rise", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150}],
};
