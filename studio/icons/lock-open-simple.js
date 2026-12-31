// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "lock-open-simple",
  label: "Unlocked simple",
  group: "Interface",
  story: "Sways, then gets pressed",
  color: "#7BC74D",
  simple: "lock-open",
  line: `<g data-part="case"><path class="s" d="M14 21 H34 A6 6 0 0 1 40 27 V36 A6 6 0 0 1 34 42 H14 A6 6 0 0 1 8 36 V27 A6 6 0 0 1 14 21 Z"/><path d="M24 29.5 V34"/></g><g data-part="shackle"><path d="M15 21 V15 A9 9 0 0 1 32.2 11.4"/></g>`,
  glyph: `<g data-part="case"><path class="b" d="M14 21 H34 A6 6 0 0 1 40 27 V36 A6 6 0 0 1 34 42 H14 A6 6 0 0 1 8 36 V27 A6 6 0 0 1 14 21 Z"/><path class="ko i" d="M24 29.5 V34"/></g><g data-part="shackle"><path class="i" d="M15 21 V15 A9 9 0 0 1 32.2 11.4"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="case"><path d="M14 21 H34 A6 6 0 0 1 40 27 V36 A6 6 0 0 1 34 42 H14 A6 6 0 0 1 8 36 V27 A6 6 0 0 1 14 21 Z" fill="#7BC74D" stroke="#7BC74D"/><path d="M24 29.5 V34" fill="none" stroke="#fff"/></g><g data-part="shackle"><path d="M15 21 V15 A9 9 0 0 1 32.2 11.4" fill="none" stroke="#7BC74D"/></g></g></svg>`,
  parts: {case: null, shackle: null},
  motion: [{verb: "ring", part: "shackle", pivot: [15, 21], style: "swing", amp: 8, cycles: 1, tone: "tick"}, {verb: "press", part: "case", depth: 1, delay: 80}],
};
