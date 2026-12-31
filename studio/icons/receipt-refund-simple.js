// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "receipt-refund-simple",
  label: "Receipt refund simple",
  group: "Money actions",
  story: "Receipt feeds, arrow darts",
  color: "#14B8A6",
  accent: "#9B6BFF",
  body: "paper",
  size: 0.3,
  simple: "receipt-refund",
  line: `<g data-part="base"><path class="s" d="M8 6 V42 L13.3 38.5 L18.7 42 L24 38.5 L29.3 42 L34.7 38.5 L40 42 V6 L34.7 9.5 L29.3 6 L24 9.5 L18.7 6 L13.3 9.5 Z"/></g><g data-part="mark"><path class="liq" d="M17 20 H26 A5 5 0 0 1 26 30 H19 M21.5 15.5 L17 20 L21.5 24.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M8 6 V42 L13.3 38.5 L18.7 42 L24 38.5 L29.3 42 L34.7 38.5 L40 42 V6 L34.7 9.5 L29.3 6 L24 9.5 L18.7 6 L13.3 9.5 Z"/></g><g data-part="mark"><path class="ko i" d="M17 20 H26 A5 5 0 0 1 26 30 H19"/><path class="ko i" d="M21.5 15.5 L17 20 L21.5 24.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M8 6 V42 L13.3 38.5 L18.7 42 L24 38.5 L29.3 42 L34.7 38.5 L40 42 V6 L34.7 9.5 L29.3 6 L24 9.5 L18.7 6 L13.3 9.5 Z" fill="#14B8A6" stroke="#14B8A6"/></g><g data-part="mark"><path d="M17 20 H26 A5 5 0 0 1 26 30 H19" fill="none" stroke="#fff"/><path d="M21.5 15.5 L17 20 L21.5 24.5" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, 2.4], hold: 50, sfx: "rustle", part: "base"}, {part: "mark", verb: "slide", by: [-3.4, 0], hold: 70, sfx: "glide", delay: 150}],
};
