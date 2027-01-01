// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "taxi-off-simple",
  label: "Taxi off simple",
  group: "Stock & transport actions",
  story: "Taxi honks, line strikes it out",
  color: "#FFC21A",
  accent: "#FF5263",
  body: "metal",
  size: 2,
  simple: "taxi-off",
  line: `<g data-part="base"><path class="s" d="M28.75 38 L6 38 L6 27.22 L6.16 25.96 L6.28 25.52 L6.52 24.92 L6.96 24.24 L7.38 23.82 L8.04 23.4 L8.63 23.18 L9.28 23.04 L9.75 23 L13.75 23"/><path d="M17 7.75 L17 5 L31 5 L31 12"/><path d="M32.25 23 L38 23 L38.72 23.04 L39.37 23.18 L39.96 23.4 L40.47 23.7 L40.91 24.09 L41.28 24.56 L41.57 25.11 L41.79 25.74 L41.93 26.44 L42 27.5 L42 32.75 M10 23 L11.1 20.21 M21.25 12 L31.24 12.01 L32.18 12.2 L33.05 12.61 L33.8 13.21 L34.11 13.57 L34.5 14.18 L38 23 M11 38 L11 43"/><circle class="pt" cx="14" cy="30.5" r="2.6"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M6 38 V27.5 C6 24.6 7.4 23 10 23 H38 C40.6 23 42 24.6 42 27.5 V38 Z"/><path class="i" d="M17 12 V5 H31 V12"/><path class="i" d="M10 23 L13.4 14.4 A4 4 0 0 1 17 12 H31 A4 4 0 0 1 34.6 14.4 L38 23"/><path class="i" d="M11 38 V43"/><path class="i" d="M37 38 V43"/><circle class="ko pt" cx="14" cy="30.5" r="2.6"/><circle class="ko pt" cx="34" cy="30.5" r="2.6"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M6 38 V27.5 C6 24.6 7.4 23 10 23 H38 C40.6 23 42 24.6 42 27.5 V38 Z" fill="#FFC21A" stroke="#FFC21A"/><path d="M17 12 V5 H31 V12" fill="none" stroke="#FFC21A"/><path d="M10 23 L13.4 14.4 A4 4 0 0 1 17 12 H31 A4 4 0 0 1 34.6 14.4 L38 23" fill="none" stroke="#FFC21A"/><path d="M11 38 V43" fill="none" stroke="#FFC21A"/><path d="M37 38 V43" fill="none" stroke="#FFC21A"/><circle cx="14" cy="30.5" r="2.6" fill="#fff"/><circle cx="34" cy="30.5" r="2.6" fill="#fff"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [-2.4, 0], hold: 50, sfx: "horn", part: "base"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
