// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bookmark-off-simple",
  label: "Bookmark off simple",
  group: "Basic documents",
  story: "Ribbon drops, line strikes it out",
  color: "#FF6B57",
  accent: "#FFC83D",
  body: "paper",
  size: 0.8,
  simple: "bookmark-off",
  line: `<g data-part="ribbon"><path class="s" d="M15.27 6.05 L16 6 L32.25 6.01 L33.21 6.15 L34.14 6.48 L34.78 6.84 L35.54 7.46 L36.16 8.22 L36.62 9.09 L36.9 10.02 L36.99 10.75 L37 27.75"/><path d="M23.8 33.14 L11 42 L11 20.25"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="ribbon"><path class="b" d="M11 11 A5 5 0 0 1 16 6 H32 A5 5 0 0 1 37 11 V42 L24 33 L11 42 Z"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="ribbon"><path d="M11 11 A5 5 0 0 1 16 6 H32 A5 5 0 0 1 37 11 V42 L24 33 L11 42 Z" fill="#FF6B57" stroke="#FF6B57"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {ribbon: null, mark: null},
  motion: [{verb: "slide", by: [0, 3], hold: 50, material: "drawer", part: "ribbon", sfx: "touch"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
