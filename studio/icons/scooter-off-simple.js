// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "scooter-off-simple",
  label: "Scooter off simple",
  group: "Stock & transport actions",
  story: "Scooter buzzes, line strikes it out",
  color: "#5CCB8A",
  accent: "#FF5263",
  body: "metal",
  size: 1,
  simple: "scooter-off",
  line: `<g data-part="base"><path class="s" d="M16.5 37 A5.5 5.5 0 0 1 11 42.5 A5.5 5.5 0 0 1 5.5 37 A5.5 5.5 0 0 1 11 31.5 A5.5 5.5 0 0 1 16.5 37 Z"/><path d="M26 7.5 L31.5 7.5 L34.94 25.87 M33.2 16.5 L33.3 18.45 L33.33 20.34 L33.29 22.16 L33.17 23.92 M27.5 36.71 L26.84 36.91 L26.14 37 L16.5 37 M4.5 29 L4.58 27.5 L4.86 25.88 L5.33 24.39 L6 23.06 L6.47 22.38 L6.86 21.9 L7.43 21.32 L7.9 20.92 L8.57 20.44 L9.11 20.12 L10.29 19.6 M23.95 33.05 L24.5 37"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M16.5 37 A5.5 5.5 0 0 1 11 42.5 A5.5 5.5 0 0 1 5.5 37 A5.5 5.5 0 0 1 11 31.5 A5.5 5.5 0 0 1 16.5 37 Z"/><path class="b" d="M43 37 A5.5 5.5 0 0 1 37.5 42.5 A5.5 5.5 0 0 1 32 37 A5.5 5.5 0 0 1 37.5 31.5 A5.5 5.5 0 0 1 43 37 Z"/><path class="i" d="M26 7.5 H31.5 L36 31.5"/><path class="i" d="M33.2 16.5 C34 28 31 37 26 37 H16.5"/><path class="i" d="M4.5 29 C4.5 23 8 19 14 19 H22 L24.5 37"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M16.5 37 A5.5 5.5 0 0 1 11 42.5 A5.5 5.5 0 0 1 5.5 37 A5.5 5.5 0 0 1 11 31.5 A5.5 5.5 0 0 1 16.5 37 Z" fill="#5CCB8A" stroke="#5CCB8A"/><path d="M43 37 A5.5 5.5 0 0 1 37.5 42.5 A5.5 5.5 0 0 1 32 37 A5.5 5.5 0 0 1 37.5 31.5 A5.5 5.5 0 0 1 43 37 Z" fill="#5CCB8A" stroke="#5CCB8A"/><path d="M26 7.5 H31.5 L36 31.5" fill="none" stroke="#5CCB8A"/><path d="M33.2 16.5 C34 28 31 37 26 37 H16.5" fill="none" stroke="#5CCB8A"/><path d="M4.5 29 C4.5 23 8 19 14 19 H22 L24.5 37" fill="none" stroke="#5CCB8A"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [-2.4, 0], hold: 50, sfx: "engine", part: "base"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
