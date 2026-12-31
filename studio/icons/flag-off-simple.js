// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "flag-off-simple",
  label: "Flag off simple",
  group: "Basic places & time",
  story: "Flag waves, line strikes it out",
  color: "#FF5263",
  accent: "#FFC83D",
  body: "cloth",
  size: 1.2,
  simple: "flag-off",
  line: `<g data-part="cloth"><path class="s" d="M15.04 5.83 L16.16 5.75 L17.51 5.79 L18.85 5.97 L19.97 6.23 L21.09 6.59 L22.21 7.05 L23.1 7.49 L25.27 8.7 L26.75 9.35 L27.82 9.7 L28.68 9.92 L30.41 10.2 L31.51 10.25 L32.63 10.21 L33.76 10.09 L34.91 9.87 L36.08 9.57 L37.28 9.18 L38.5 8.7 L40 8 L40 27 L38.5 27.7 L37.28 28.18"/><path d="M15.72 24.77 L14.82 24.86 L13.93 25.02 L12.36 25.44 L10.57 26.16 L9 27"/></g><path d="M9 18.25 L9 43"/><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="cloth"><path class="b" d="M9 8 C14 5 19 5 24 8 C29 11 34 11 40 8 L40 27 C34 30 29 30 24 27 C19 24 14 24 9 27"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><path class="i" d="M9 5 L9 8"/><path class="i" d="M9 27 L9 43"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g><path class="ko i" d="M9 8 L9 27"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="cloth"><path d="M9 8 C14 5 19 5 24 8 C29 11 34 11 40 8 L40 27 C34 30 29 30 24 27 C19 24 14 24 9 27" fill="#FF5263" stroke="#FF5263"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M9 5 L9 8" fill="none" stroke="#FF5263"/><path d="M9 27 L9 43" fill="none" stroke="#FF5263"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FFC83D"/></g><path d="M9 8 L9 27" fill="none" stroke="#fff"/></g></svg>`,
  parts: {cloth: null, mark: null},
  motion: [{verb: "ring", part: "cloth", pivot: [9, 18], amp: 7, cycles: 2, tone: "none", sfx: "touch"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
