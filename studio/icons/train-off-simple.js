// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "train-off-simple",
  label: "Train off simple",
  group: "Rides",
  story: "Train pulls in, line strikes it out",
  color: "#2DB36F",
  accent: "#FF5263",
  body: "metal",
  size: 5,
  simple: "train-off",
  line: `<g data-part="base"><path class="s" d="M27.75 37 L17 37 L16 36.93 L15.03 36.72 L13.87 36.26 L13.01 35.75 L12.05 34.95 L11.4 34.19 L10.74 33.13 L10.36 32.21 L10.07 31 L10 30 L10 19.25"/><path class="s" d="M14.55 5.44 L15.76 5.11 L16.75 5 L31.5 5.02 L32.73 5.22 L33.91 5.63 L34.99 6.25 L35.95 7.05 L36.75 8.01 L37.26 8.87 L37.72 10.03 L37.96 11.25 L38 12 L38 28.75"/><circle class="pt" cx="18" cy="29.5" r="2.4"/><path d="M10 21.5 L12.25 21.5 M30.75 21.5 L38 21.5"/><path d="M15.5 37 L11.5 43"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M17 5 H31 A7 7 0 0 1 38 12 V30 A7 7 0 0 1 31 37 H17 A7 7 0 0 1 10 30 V12 A7 7 0 0 1 17 5 Z"/><path class="i" d="M15.5 37l-4 6"/><path class="i" d="M32.5 37l4 6"/><circle class="ko pt" cx="18" cy="29.5" r="2.4"/><circle class="ko pt" cx="30" cy="29.5" r="2.4"/><path class="ko i" d="M10 21.5h28"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M17 5 H31 A7 7 0 0 1 38 12 V30 A7 7 0 0 1 31 37 H17 A7 7 0 0 1 10 30 V12 A7 7 0 0 1 17 5 Z" fill="#2DB36F" stroke="#2DB36F"/><path d="M15.5 37l-4 6" fill="none" stroke="#2DB36F"/><path d="M32.5 37l4 6" fill="none" stroke="#2DB36F"/><circle cx="18" cy="29.5" r="2.4" fill="#fff"/><circle cx="30" cy="29.5" r="2.4" fill="#fff"/><path d="M10 21.5h28" fill="none" stroke="#fff"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, -1.8], hold: 50, sfx: "train", part: "base"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
