// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "calendar-off-simple",
  label: "Calendar off simple",
  group: "Time",
  story: "Page flips, line strikes it out",
  color: "#FF6B5E",
  accent: "#FFC83D",
  body: "paper",
  size: 0.8,
  simple: "calendar-off",
  line: `<g data-part="page"><path class="s" d="M19.25 10 L34 10 L34.75 10.04 L35.97 10.28 L37.13 10.74 L38.19 11.4 L38.95 12.05 L39.75 13.01 L40.26 13.87 L40.72 15.03 L40.96 16.25 L41 17 L41 31.75"/><path class="s" d="M32.75 42 L13.5 41.98 L12.27 41.78 L11.09 41.37 L10.01 40.75 L9.05 39.95 L8.25 38.99 L7.63 37.91 L7.22 36.73 L7.02 35.5 L7 17 L7.04 16.25"/><path d="M7 20.5 L11.25 20.5 M29.75 20.5 L41 20.5"/><circle class="pt" cx="16.5" cy="31" r="2.4"/></g><path d="M32 6 L32 13.5"/><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="page"><path class="b" d="M14 10 H34 A7 7 0 0 1 41 17 V35 A7 7 0 0 1 34 42 H14 A7 7 0 0 1 7 35 V17 A7 7 0 0 1 14 10 Z"/><path class="ko i" d="M7 20.5h34"/><circle class="ko pt" cx="16.5" cy="31" r="2.4"/><circle class="ko pt" cx="24" cy="31" r="2.4"/><circle class="ko pt" cx="31.5" cy="31" r="2.4"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><path class="i" d="M16 6 L16 10"/><path class="i" d="M32 6 L32 10"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g><path class="ko i" d="M16 10 L16 13.5"/><path class="ko i" d="M32 10 L32 13.5"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="page"><path d="M14 10 H34 A7 7 0 0 1 41 17 V35 A7 7 0 0 1 34 42 H14 A7 7 0 0 1 7 35 V17 A7 7 0 0 1 14 10 Z" fill="#FF6B5E" stroke="#FF6B5E"/><path d="M7 20.5h34" fill="none" stroke="#fff"/><circle cx="16.5" cy="31" r="2.4" fill="#fff"/><circle cx="24" cy="31" r="2.4" fill="#fff"/><circle cx="31.5" cy="31" r="2.4" fill="#fff"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M16 6 L16 10" fill="none" stroke="#FF6B5E"/><path d="M32 6 L32 10" fill="none" stroke="#FF6B5E"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FFC83D"/></g><path d="M16 10 L16 13.5" fill="none" stroke="#fff"/><path d="M32 10 L32 13.5" fill="none" stroke="#fff"/></g></svg>`,
  parts: {page: null, mark: null},
  motion: [{verb: "open", part: "page", hinge: [24, 10], mode: "fold", fold: 0.3, hold: 90, material: "paper"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
