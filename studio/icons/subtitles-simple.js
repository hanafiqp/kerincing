// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "subtitles-simple",
  label: "Subtitles simple",
  group: "Media controls",
  story: "Captions pop up, line by line",
  color: "#3B82F6",
  simple: "subtitles",
  line: `<path class="s" d="M9 8 H39 A5 5 0 0 1 44 13 V35 A5 5 0 0 1 39 40 H9 A5 5 0 0 1 4 35 V13 A5 5 0 0 1 9 8 Z"/><g data-part="line1"><path d="M37.7 26 L10.3 26"/></g><g data-part="line2"><path d="M32.7 34 L15.3 34"/></g>`,
  glyph: `<path class="b" d="M9 8 H39 A5 5 0 0 1 44 13 V35 A5 5 0 0 1 39 40 H9 A5 5 0 0 1 4 35 V13 A5 5 0 0 1 9 8 Z"/><g data-part="line1"><path class="ko i" d="M37.7 26 L10.3 26"/></g><g data-part="line2"><path class="ko i" d="M32.7 34 L15.3 34"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 8 H39 A5 5 0 0 1 44 13 V35 A5 5 0 0 1 39 40 H9 A5 5 0 0 1 4 35 V13 A5 5 0 0 1 9 8 Z" fill="#3B82F6" stroke="#3B82F6"/><g data-part="line1"><path d="M37.7 26 L10.3 26" fill="none" stroke="#fff"/></g><g data-part="line2"><path d="M32.7 34 L15.3 34" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {line1: null, line2: null},
  motion: [{verb: "pop", part: "line1", scale: 1.15, sfx: "typing"}, {verb: "pop", part: "line2", scale: 1.2, delay: 200, tone: "none"}],
};
