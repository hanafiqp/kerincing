// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "backspace-simple",
  label: "Backspace simple",
  group: "Basics",
  story: "Knocks back one letter",
  color: "#FF8F4A",
  body: "plastic",
  size: 0.7,
  simple: "backspace",
  line: `<g data-part="key"><path class="s" d="M17.6 8 H39 A5 5 0 0 1 44 13 V35 A5 5 0 0 1 39 40 H17.6 A5 5 0 0 1 13.8 38.2 L4.9 26.6 A4.2 4.2 0 0 1 4.9 21.4 L13.8 9.8 A5 5 0 0 1 17.6 8 Z"/><path d="M21.6 17.6 L34 30.4 M34 17.6 L21.6 30.4"/></g>`,
  glyph: `<g data-part="key"><path class="b" d="M17.6 8 H39 A5 5 0 0 1 44 13 V35 A5 5 0 0 1 39 40 H17.6 A5 5 0 0 1 13.8 38.2 L4.9 26.6 A4.2 4.2 0 0 1 4.9 21.4 L13.8 9.8 A5 5 0 0 1 17.6 8 Z"/><path class="ko i" d="M21.6 17.6 L34 30.4"/><path class="ko i" d="M34 17.6 L21.6 30.4"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="key"><path d="M17.6 8 H39 A5 5 0 0 1 44 13 V35 A5 5 0 0 1 39 40 H17.6 A5 5 0 0 1 13.8 38.2 L4.9 26.6 A4.2 4.2 0 0 1 4.9 21.4 L13.8 9.8 A5 5 0 0 1 17.6 8 Z" fill="#FF8F4A" stroke="#FF8F4A"/><path d="M21.6 17.6 L34 30.4" fill="none" stroke="#fff"/><path d="M34 17.6 L21.6 30.4" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {key: null},
  motion: [{verb: "slide", part: "key", by: [-5, 0], hold: 30, sfx: "erase"}],
};
