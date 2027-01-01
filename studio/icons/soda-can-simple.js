// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "soda-can-simple",
  label: "Soda can simple",
  group: "Food & drink",
  story: "Tab pops open, fizz bubbles up",
  color: "#E63946",
  simple: "soda-can",
  line: `<path class="s" d="M14.5 11 H33.5 L37 17 V36.5 L33.5 43 H14.5 L11 36.5 V17 Z"/><path d="M11 17 H37"/><path d="M18 28.5 C20.5 24.5 22.5 25 24 28.5 S27.8 32.5 30 28.5"/><g data-part="tab"><path d="M22 11 L28 4.5"/></g>`,
  glyph: `<path class="b" d="M14.5 11 H33.5 L37 17 V36.5 L33.5 43 H14.5 L11 36.5 V17 Z"/><g data-part="tab"><path class="i" d="M22 11 L28 4.5"/></g><path class="ko i" d="M11 17 H37"/><path class="ko i" d="M18 28.5 C20.5 24.5 22.5 25 24 28.5 S27.8 32.5 30 28.5"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 11 H33.5 L37 17 V36.5 L33.5 43 H14.5 L11 36.5 V17 Z" fill="#E63946" stroke="#E63946"/><g data-part="tab"><path d="M22 11 L28 4.5" fill="none" stroke="#E63946"/></g><path d="M11 17 H37" fill="none" stroke="#fff"/><path d="M18 28.5 C20.5 24.5 22.5 25 24 28.5 S27.8 32.5 30 28.5" fill="none" stroke="#fff"/></g></svg>`,
  parts: {tab: null},
  motion: [{verb: "open", part: "tab", hinge: [23, 10.3], angle: -40, hold: 420, revealBy: -10, material: "hard"}],
};
