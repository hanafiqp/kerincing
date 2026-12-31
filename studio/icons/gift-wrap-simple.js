// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "gift-wrap-simple",
  label: "Gift wrap simple",
  group: "Shopping",
  story: "Slides out and back, then pops",
  color: "#E64980",
  accent: "#FFC233",
  simple: "gift-wrap",
  line: `<path class="s" d="M10 24.5V37a5 5 0 0 0 5 5h18a5 5 0 0 0 5-5V24.5"/><g data-part="sheet"><path class="s" d="M9 15 H39 A3 3 0 0 1 42 18 V21.5 A3 3 0 0 1 39 24.5 H9 A3 3 0 0 1 6 21.5 V18 A3 3 0 0 1 9 15 Z"/><g data-part="bow"><path class="s" d="M24 15h-8.5a4.5 4.5 0 0 1 0-9C20 6 23 10 24 15Z"/><path class="s" d="M24 15h8.5a4.5 4.5 0 0 0 0-9C28 6 25 10 24 15Z"/></g><path d="M24 15v9.5"/></g><path d="M24 24.5v17.5"/>`,
  glyph: `<path class="b" d="M10 24.5V37a5 5 0 0 0 5 5h18a5 5 0 0 0 5-5V24.5"/><g data-part="sheet"><path class="gap b" d="M9 15 H39 A3 3 0 0 1 42 18 V21.5 A3 3 0 0 1 39 24.5 H9 A3 3 0 0 1 6 21.5 V18 A3 3 0 0 1 9 15 Z"/><path class="b" d="M9 15 H39 A3 3 0 0 1 42 18 V21.5 A3 3 0 0 1 39 24.5 H9 A3 3 0 0 1 6 21.5 V18 A3 3 0 0 1 9 15 Z"/><g data-part="bow"><path class="gap b" d="M24 15h-8.5a4.5 4.5 0 0 1 0-9C20 6 23 10 24 15Z"/><path class="b" d="M24 15h-8.5a4.5 4.5 0 0 1 0-9C20 6 23 10 24 15Z"/><path class="gap b" d="M24 15h8.5a4.5 4.5 0 0 0 0-9C28 6 25 10 24 15Z"/><path class="b" d="M24 15h8.5a4.5 4.5 0 0 0 0-9C28 6 25 10 24 15Z"/></g><path class="ko i" d="M24 15v9.5"/></g><path class="ko i" d="M24 24.5v17.5"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10 24.5V37a5 5 0 0 0 5 5h18a5 5 0 0 0 5-5V24.5" fill="#E64980" stroke="#E64980"/><g data-part="sheet"><path d="M9 15 H39 A3 3 0 0 1 42 18 V21.5 A3 3 0 0 1 39 24.5 H9 A3 3 0 0 1 6 21.5 V18 A3 3 0 0 1 9 15 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M9 15 H39 A3 3 0 0 1 42 18 V21.5 A3 3 0 0 1 39 24.5 H9 A3 3 0 0 1 6 21.5 V18 A3 3 0 0 1 9 15 Z" fill="#E64980" stroke="#E64980"/><g data-part="bow"><path d="M24 15h-8.5a4.5 4.5 0 0 1 0-9C20 6 23 10 24 15Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M24 15h-8.5a4.5 4.5 0 0 1 0-9C20 6 23 10 24 15Z" fill="#E64980" stroke="#E64980"/><path d="M24 15h8.5a4.5 4.5 0 0 0 0-9C28 6 25 10 24 15Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M24 15h8.5a4.5 4.5 0 0 0 0-9C28 6 25 10 24 15Z" fill="#E64980" stroke="#E64980"/></g><path d="M24 15v9.5" fill="none" stroke="#fff"/></g><path d="M24 24.5v17.5" fill="none" stroke="#fff"/></g></svg>`,
  parts: {sheet: null, bow: "sheet"},
  motion: [{verb: "slide", part: "sheet", by: [0, -2.4], hold: 260, material: "none", sfx: "rustle"}, {verb: "pop", part: "bow", scale: 1.12, origin: "50% 100%", delay: 480, tone: "none", sfx: "none"}],
};
