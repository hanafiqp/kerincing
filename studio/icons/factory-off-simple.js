// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "factory-off-simple",
  label: "Factory off simple",
  group: "Building actions",
  story: "Steam goes up, line strikes it out",
  color: "#F07A3A",
  accent: "#FFC83D",
  body: "stone",
  size: 8,
  simple: "factory-off",
  line: `<g data-part="base"><path class="s" d="M30 20.75 L30 7 L42 7 L42 32.75"/><path class="s" d="M32.25 41.5 L8.25 41.49 L7.76 41.42 L7.05 41.18 L6.4 40.8 L6.03 40.47 L5.56 39.89 L5.32 39.45 L5.08 38.74 L5.01 38.25 L5 18.5 L16.02 25.11"/><circle class="pt" cx="14.5" cy="33.5" r="2.4"/><circle class="pt" cx="23.5" cy="33.5" r="2.4"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M5 38 V18.5 L17.5 26 V18.5 L30 26 V7 H42 V38 A3.5 3.5 0 0 1 38.5 41.5 H8.5 A3.5 3.5 0 0 1 5 38 Z"/><circle class="ko pt" cx="14.5" cy="33.5" r="2.4"/><circle class="ko pt" cx="23.5" cy="33.5" r="2.4"/><circle class="ko pt" cx="32.5" cy="33.5" r="2.4"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M5 38 V18.5 L17.5 26 V18.5 L30 26 V7 H42 V38 A3.5 3.5 0 0 1 38.5 41.5 H8.5 A3.5 3.5 0 0 1 5 38 Z" fill="#F07A3A" stroke="#F07A3A"/><circle cx="14.5" cy="33.5" r="2.4" fill="#fff"/><circle cx="23.5" cy="33.5" r="2.4" fill="#fff"/><circle cx="32.5" cy="33.5" r="2.4" fill="#fff"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.4, sfx: "steam", part: "base"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
