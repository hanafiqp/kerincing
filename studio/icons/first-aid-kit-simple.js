// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "first-aid-kit-simple",
  label: "First aid kit simple",
  group: "Health",
  story: "Gets pressed, then pops",
  color: "#F43F5E",
  accent: "#F4A261",
  simple: "first-aid-kit",
  line: `<g data-part="body"><path class="s" d="M10 14 H38 A5 5 0 0 1 43 19 V36 A5 5 0 0 1 38 41 H10 A5 5 0 0 1 5 36 V19 A5 5 0 0 1 10 14 Z"/><path d="M16 14 V10 A4 4 0 0 1 20 6 H28 A4 4 0 0 1 32 10 V14"/><g data-part="mark"><path class="liq" d="M24 21 V34 M17.5 27.5 H30.5"/></g></g>`,
  glyph: `<g data-part="body"><path class="b" d="M10 14 H38 A5 5 0 0 1 43 19 V36 A5 5 0 0 1 38 41 H10 A5 5 0 0 1 5 36 V19 A5 5 0 0 1 10 14 Z"/><path class="i" d="M16 14 V10 A4 4 0 0 1 20 6 H28 A4 4 0 0 1 32 10 V14"/><g data-part="mark"><path class="ko i" d="M24 21 V34"/><path class="ko i" d="M17.5 27.5 H30.5"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="body"><path d="M10 14 H38 A5 5 0 0 1 43 19 V36 A5 5 0 0 1 38 41 H10 A5 5 0 0 1 5 36 V19 A5 5 0 0 1 10 14 Z" fill="#F43F5E" stroke="#F43F5E"/><path d="M16 14 V10 A4 4 0 0 1 20 6 H28 A4 4 0 0 1 32 10 V14" fill="none" stroke="#F43F5E"/><g data-part="mark"><path d="M24 21 V34" fill="none" stroke="#fff"/><path d="M17.5 27.5 H30.5" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {body: null, mark: "body"},
  motion: [{verb: "press", part: "body", depth: 1.6}, {verb: "pop", part: "mark", scale: 1.25, delay: 150, tone: "pop"}],
};
