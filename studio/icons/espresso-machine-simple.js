// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "espresso-machine-simple",
  label: "Espresso machine simple",
  group: "Hotel room",
  story: "Button pressed, espresso pours into the cup",
  color: "#EE7D3B",
  accent: "#9a6440",
  simple: "espresso-machine",
  line: `<path class="s" d="M10 4.5 H38 A4 4 0 0 1 42 8.5 V12.5 A4 4 0 0 1 38 16.5 H10 A4 4 0 0 1 6 12.5 V8.5 A4 4 0 0 1 10 4.5 Z"/><g data-part="coffee"><path class="s" d="M11.5 28 H25.5 V30.5 A5 5 0 0 1 20.5 35.5 H16.5 A5 5 0 0 1 11.5 30.5 Z"/></g><path d="M36 16.5 V43.5 M6 43.5 H42"/><g data-part="head"><path d="M18.5 16.5 V21"/></g><g data-part="button"><circle class="pt" cx="34.5" cy="10.5" r="2.1"/></g>`,
  glyph: `<path class="b" d="M10 4.5 H38 A4 4 0 0 1 42 8.5 V12.5 A4 4 0 0 1 38 16.5 H10 A4 4 0 0 1 6 12.5 V8.5 A4 4 0 0 1 10 4.5 Z"/><g data-part="coffee"><path class="b" d="M11.5 28 H25.5 V30.5 A5 5 0 0 1 20.5 35.5 H16.5 A5 5 0 0 1 11.5 30.5 Z"/></g><path class="i" d="M36 16.5 V43.5"/><path class="i" d="M6 43.5 H42"/><g data-part="head"><path class="i" d="M18.5 16.5 V21"/></g><g data-part="button"><circle class="ko pt" cx="34.5" cy="10.5" r="2.1"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10 4.5 H38 A4 4 0 0 1 42 8.5 V12.5 A4 4 0 0 1 38 16.5 H10 A4 4 0 0 1 6 12.5 V8.5 A4 4 0 0 1 10 4.5 Z" fill="#EE7D3B" stroke="#EE7D3B"/><g data-part="coffee"><path d="M11.5 28 H25.5 V30.5 A5 5 0 0 1 20.5 35.5 H16.5 A5 5 0 0 1 11.5 30.5 Z" fill="#EE7D3B" stroke="#EE7D3B"/></g><path d="M36 16.5 V43.5" fill="none" stroke="#EE7D3B"/><path d="M6 43.5 H42" fill="none" stroke="#EE7D3B"/><g data-part="head"><path d="M18.5 16.5 V21" fill="none" stroke="#EE7D3B"/></g><g data-part="button"><circle cx="34.5" cy="10.5" r="2.1" fill="#fff"/></g></g></svg>`,
  parts: {coffee: null, head: null, button: null},
  motion: [{verb: "press", part: "button", depth: 1.2}, {verb: "pour", part: "head", pivot: [24, 18], angle: 0, fill: "coffee", hold: 700, delay: 180, sfx: "water"}],
};
