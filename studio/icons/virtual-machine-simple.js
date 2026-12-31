// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "virtual-machine-simple",
  label: "Virtual machine simple",
  group: "Infrastructure",
  story: "A computer in a computer",
  color: "#16B8C4",
  accent: "#FF8A3D",
  body: "ui",
  size: 1,
  simple: "virtual-machine",
  line: `<g data-part="screen"><path class="s" d="M9.5 6 H38.5 A5 5 0 0 1 43.5 11 V29 A5 5 0 0 1 38.5 34 H9.5 A5 5 0 0 1 4.5 29 V11 A5 5 0 0 1 9.5 6 Z"/><path d="M24 34 V42 M15.5 42 H32.5"/></g><g data-part="inner"><path class="s lt" d="M18 14.5 H30 A3 3 0 0 1 33 17.5 V22.5 A3 3 0 0 1 30 25.5 H18 A3 3 0 0 1 15 22.5 V17.5 A3 3 0 0 1 18 14.5 Z"/></g>`,
  glyph: `<g data-part="screen"><path class="b" d="M9.5 6 H38.5 A5 5 0 0 1 43.5 11 V29 A5 5 0 0 1 38.5 34 H9.5 A5 5 0 0 1 4.5 29 V11 A5 5 0 0 1 9.5 6 Z"/><path class="i" d="M24 34 V42"/><path class="i" d="M15.5 42 H32.5"/></g><g data-part="inner"><path class="ko i" d="M18 14.5 H30 A3 3 0 0 1 33 17.5 V22.5 A3 3 0 0 1 30 25.5 H18 A3 3 0 0 1 15 22.5 V17.5 A3 3 0 0 1 18 14.5 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="screen"><path d="M9.5 6 H38.5 A5 5 0 0 1 43.5 11 V29 A5 5 0 0 1 38.5 34 H9.5 A5 5 0 0 1 4.5 29 V11 A5 5 0 0 1 9.5 6 Z" fill="#16B8C4" stroke="#16B8C4"/><path d="M24 34 V42" fill="none" stroke="#16B8C4"/><path d="M15.5 42 H32.5" fill="none" stroke="#16B8C4"/></g><g data-part="inner"><path d="M18 14.5 H30 A3 3 0 0 1 33 17.5 V22.5 A3 3 0 0 1 30 25.5 H18 A3 3 0 0 1 15 22.5 V17.5 A3 3 0 0 1 18 14.5 Z" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {screen: null, inner: null},
  motion: [{verb: "pop", part: "inner", scale: 1.14, sfx: "click"}],
};
