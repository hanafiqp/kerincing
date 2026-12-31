// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "door-simple",
  label: "Door simple",
  group: "Room",
  story: "Swings open, warm light inside",
  color: "#2E7DD1",
  body: "wood",
  size: 2.2,
  simple: "door",
  line: `<g data-part="door"><path class="s" d="M11 42 V10 A4 4 0 0 1 15 6 H33 A4 4 0 0 1 37 10 V42"/><circle class="pt" cx="29" cy="25" r="2.4"/></g><path d="M5 42 H43"/>`,
  glyph: `<g data-part="door"><path class="b" d="M11 42 V10 A4 4 0 0 1 15 6 H33 A4 4 0 0 1 37 10 V42"/><circle class="ko pt" cx="29" cy="25" r="2.4"/></g><path class="i" d="M5 42 H43"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="door"><path d="M11 42 V10 A4 4 0 0 1 15 6 H33 A4 4 0 0 1 37 10 V42" fill="#2E7DD1" stroke="#2E7DD1"/><circle cx="29" cy="25" r="2.4" fill="#fff"/></g><path d="M5 42 H43" fill="none" stroke="#2E7DD1"/></g></svg>`,
  parts: {door: null},
  motion: [{verb: "open", part: "door", hinge: [11, 26], mode: "fold", axis: "x", fold: 0.6, hold: 450, material: "hard"}],
};
