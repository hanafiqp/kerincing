// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "ship-off-simple",
  label: "Ship off simple",
  group: "Rides",
  story: "Ship rocks, line strikes it out",
  color: "#4F7BFF",
  accent: "#FF5263",
  body: "metal",
  size: 9,
  simple: "ship-off",
  line: `<g data-part="base"><path class="s" d="M27.79 18.73 L42.5 23.5 L39.64 30.29"/><path d="M9.5 33 L5.5 23.5 L12.14 21.35 M19.75 10.5 L35.5 10.5 L35.5 21 M24 10.5 L24 5"/><path d="M5 41 L6.28 40.92 L7.52 40.63 L8.69 40.11 L10.44 39.06 L11.39 38.57 L12.53 38.21 L13.69 38.03 L14.5 38 L15.3 38.03 L16.01 38.11 L16.83 38.3 L17.38 38.49 L18.03 38.78 L20.02 39.98 L20.95 40.45 L22.07 40.8 L22.72 40.92 L23.46 40.99 L24.28 41 L25.04 40.95 L25.72 40.85 L26.52 40.64 L27.68 40.14 L29.67 38.94"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M9.5 33 5.5 23.5 24 17.5l18.5 6-4 9.5 Z"/><path class="i" d="M12.5 21V10.5h23V21"/><path class="i" d="M24 10.5V5"/><path class="i" d="M5 41c4.7 0 4.7-3 9.5-3s4.7 3 9.5 3 4.7-3 9.5-3 4.7 3 9.5 3"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M9.5 33 5.5 23.5 24 17.5l18.5 6-4 9.5 Z" fill="#4F7BFF" stroke="#4F7BFF"/><path d="M12.5 21V10.5h23V21" fill="none" stroke="#4F7BFF"/><path d="M24 10.5V5" fill="none" stroke="#4F7BFF"/><path d="M5 41c4.7 0 4.7-3 9.5-3s4.7 3 9.5 3 4.7-3 9.5-3 4.7 3 9.5 3" fill="none" stroke="#4F7BFF"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 5, cycles: 1, tone: "none", sfx: "ship-horn", part: "base"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
