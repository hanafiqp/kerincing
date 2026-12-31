// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "map-off-simple",
  label: "Map off simple",
  group: "Places on the map",
  story: "Map flutters, line strikes it out",
  color: "#F6A24A",
  accent: "#FF5263",
  body: "paper",
  size: 1.1,
  simple: "map-off",
  line: `<g data-part="base"><path class="s" d="M6 15.25 L6 41 L17.5 36 L30.5 41"/><path class="s" d="M30.5 21.25 L30.5 12 L42 7 L42 32.75"/><path d="M30.5 12 L17.5 7 L16.6 7.39 M17.5 26.75 L17.5 36"/><path d="M31.4 40.61 L30.5 41 L30.5 39.75"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M30.5 12 L17.5 7 L6 12 V41 L17.5 36 L30.5 41"/><path class="gap b" d="M30.5 12 L42 7 V36 L30.5 41 Z"/><path class="b" d="M30.5 12 L42 7 V36 L30.5 41 Z"/><path class="ko i" d="M17.5 7 V36"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M30.5 12 L17.5 7 L6 12 V41 L17.5 36 L30.5 41" fill="#F6A24A" stroke="#F6A24A"/><path d="M30.5 12 L42 7 V36 L30.5 41 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M30.5 12 L42 7 V36 L30.5 41 Z" fill="#F6A24A" stroke="#F6A24A"/><path d="M17.5 7 V36" fill="none" stroke="#fff"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 24], amp: 4, cycles: 1, tone: "none", sfx: "rustle", part: "base"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
