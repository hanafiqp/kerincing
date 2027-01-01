// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "briefcase-off-simple",
  label: "Briefcase off simple",
  group: "Work & school",
  story: "Case swings, line strikes it out",
  color: "#B9743F",
  accent: "#FF5263",
  body: "leather",
  size: 1.2,
  simple: "briefcase-off",
  line: `<g data-part="case"><path class="s" d="M23.25 14 L38.99 14.02 L39.71 14.15 L40.64 14.48 L41.28 14.84 L42.04 15.46 L42.66 16.22 L43.02 16.86 L43.35 17.79 L43.48 18.51 L43.5 34.25"/><path class="s" d="M31.75 41 L9.25 40.99 L8.52 40.9 L7.59 40.62 L6.72 40.16 L5.96 39.54 L5.34 38.78 L4.98 38.14 L4.65 37.21 L4.51 36.25 L4.5 19 L4.6 18.02 L4.88 17.09 L5.34 16.22 L5.8 15.64 L6.14 15.3"/><path d="M17.08 7.93 L17.67 7.17 L18.43 6.58 L19.31 6.18 L20.02 6.03 L27.74 6.01 L28.46 6.12 L29.14 6.35 L29.97 6.85 L30.49 7.35 L31.04 8.14 L31.32 8.81 L31.49 9.76 L31.5 14 M4.5 26 L16.75 26 M35.25 26 L43.5 26"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="case"><path class="b" d="M9.5 14 H38.5 A5 5 0 0 1 43.5 19 V36 A5 5 0 0 1 38.5 41 H9.5 A5 5 0 0 1 4.5 36 V19 A5 5 0 0 1 9.5 14 Z"/><path class="i" d="M16.5 14 V10 A4 4 0 0 1 20.5 6 H27.5 A4 4 0 0 1 31.5 10 V14"/><path class="ko i" d="M4.5 26 H43.5"/><path class="ko i" d="M24 23 V29"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="case"><path d="M9.5 14 H38.5 A5 5 0 0 1 43.5 19 V36 A5 5 0 0 1 38.5 41 H9.5 A5 5 0 0 1 4.5 36 V19 A5 5 0 0 1 9.5 14 Z" fill="#B9743F" stroke="#B9743F"/><path d="M16.5 14 V10 A4 4 0 0 1 20.5 6 H27.5 A4 4 0 0 1 31.5 10 V14" fill="none" stroke="#B9743F"/><path d="M4.5 26 H43.5" fill="none" stroke="#fff"/><path d="M24 23 V29" fill="none" stroke="#fff"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {case: null, mark: null},
  motion: [{verb: "ring", part: "case", pivot: [24, 6], amp: 6, cycles: 1, tone: "none", sfx: "clasp"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
