// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "briefcase-simple",
  label: "Briefcase simple",
  group: "Basic shopping",
  story: "Swings by its handle",
  color: "#B9743F",
  body: "leather",
  size: 1.2,
  simple: "briefcase",
  line: `<g data-part="case"><path class="s" d="M9.5 14 H38.5 A5 5 0 0 1 43.5 19 V36 A5 5 0 0 1 38.5 41 H9.5 A5 5 0 0 1 4.5 36 V19 A5 5 0 0 1 9.5 14 Z"/><path d="M16.5 14 V10 A4 4 0 0 1 20.5 6 H27.5 A4 4 0 0 1 31.5 10 V14 M4.5 26 H43.5 M24 23 V29"/></g>`,
  glyph: `<g data-part="case"><path class="b" d="M9.5 14 H38.5 A5 5 0 0 1 43.5 19 V36 A5 5 0 0 1 38.5 41 H9.5 A5 5 0 0 1 4.5 36 V19 A5 5 0 0 1 9.5 14 Z"/><path class="i" d="M16.5 14 V10 A4 4 0 0 1 20.5 6 H27.5 A4 4 0 0 1 31.5 10 V14"/><path class="ko i" d="M4.5 26 H43.5"/><path class="ko i" d="M24 23 V29"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="case"><path d="M9.5 14 H38.5 A5 5 0 0 1 43.5 19 V36 A5 5 0 0 1 38.5 41 H9.5 A5 5 0 0 1 4.5 36 V19 A5 5 0 0 1 9.5 14 Z" fill="#B9743F" stroke="#B9743F"/><path d="M16.5 14 V10 A4 4 0 0 1 20.5 6 H27.5 A4 4 0 0 1 31.5 10 V14" fill="none" stroke="#B9743F"/><path d="M4.5 26 H43.5" fill="none" stroke="#fff"/><path d="M24 23 V29" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {case: null},
  motion: [{verb: "ring", part: "case", pivot: [24, 6], amp: 6, cycles: 1, tone: "none", sfx: "clasp"}],
};
