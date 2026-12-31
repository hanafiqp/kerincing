// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "calendar-minus-simple",
  label: "Calendar minus simple",
  group: "Time",
  story: "Gets pressed, then slides out and back",
  color: "#FF6B5E",
  accent: "#5B7CFF",
  body: "paper",
  size: 0.8,
  simple: "calendar-minus",
  line: `<g data-part="page"><path class="s" d="M14 8.5 H34 A7 7 0 0 1 41 15.5 V35.5 A7 7 0 0 1 34 42.5 H14 A7 7 0 0 1 7 35.5 V15.5 A7 7 0 0 1 14 8.5 Z"/><path d="M7 18.5 H41 M16 4.5 V12 M32 4.5 V12"/><g data-part="mark"><path class="liq" d="M17.5 30.5 H30.5"/></g></g>`,
  glyph: `<g data-part="page"><path class="b" d="M14 8.5 H34 A7 7 0 0 1 41 15.5 V35.5 A7 7 0 0 1 34 42.5 H14 A7 7 0 0 1 7 35.5 V15.5 A7 7 0 0 1 14 8.5 Z"/><path class="i" d="M16 4.5 L16 8.5"/><path class="i" d="M32 4.5 L32 8.5"/><g data-part="mark"><path class="ko i" d="M17.5 30.5 H30.5"/></g><path class="ko i" d="M7 18.5 H41"/><path class="ko i" d="M16 8.5 L16 12"/><path class="ko i" d="M32 8.5 L32 12"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="page"><path d="M14 8.5 H34 A7 7 0 0 1 41 15.5 V35.5 A7 7 0 0 1 34 42.5 H14 A7 7 0 0 1 7 35.5 V15.5 A7 7 0 0 1 14 8.5 Z" fill="#FF6B5E" stroke="#FF6B5E"/><path d="M16 4.5 L16 8.5" fill="none" stroke="#FF6B5E"/><path d="M32 4.5 L32 8.5" fill="none" stroke="#FF6B5E"/><g data-part="mark"><path d="M17.5 30.5 H30.5" fill="none" stroke="#fff"/></g><path d="M7 18.5 H41" fill="none" stroke="#fff"/><path d="M16 8.5 L16 12" fill="none" stroke="#fff"/><path d="M32 8.5 L32 12" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {page: null, mark: "page"},
  motion: [{verb: "press", part: "page", depth: 1.6, sfx: "rustle"}, {verb: "slide", part: "mark", by: [-4, 0], hold: 90, sfx: "remove", delay: 150}],
};
