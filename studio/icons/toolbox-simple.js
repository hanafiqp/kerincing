// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "toolbox-simple",
  label: "Toolbox simple",
  group: "Tools",
  story: "Latches flip, lid tips, tools rise",
  color: "#F2453D",
  accent: "#FFC93C",
  simple: "toolbox",
  line: `<path class="s" d="M5 27 V36 A5 5 0 0 0 10 41 H38 A5 5 0 0 0 43 36 V27 Z"/><g data-part="lid"><path class="s" d="M5 27 V21 A5 5 0 0 1 10 16 H38 A5 5 0 0 1 43 21 V27 Z"/><path d="M16 16 V11 A4 4 0 0 1 20 7 H28 A4 4 0 0 1 32 11 V16"/><g data-part="latchL"><path d="M15.5 24 V31"/></g><g data-part="latchR"><path d="M32.5 24 V31"/></g></g>`,
  glyph: `<path class="b" d="M5 27 V36 A5 5 0 0 0 10 41 H38 A5 5 0 0 0 43 36 V27 Z"/><g data-part="lid"><path class="gap b" d="M5 27 V21 A5 5 0 0 1 10 16 H38 A5 5 0 0 1 43 21 V27 Z"/><path class="b" d="M5 27 V21 A5 5 0 0 1 10 16 H38 A5 5 0 0 1 43 21 V27 Z"/><path class="i" d="M16 16 V11 A4 4 0 0 1 20 7 H28 A4 4 0 0 1 32 11 V16"/><g data-part="latchL"><path class="ko i" d="M15.5 24 L15.5 31"/></g><g data-part="latchR"><path class="ko i" d="M32.5 24 L32.5 31"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 27 V36 A5 5 0 0 0 10 41 H38 A5 5 0 0 0 43 36 V27 Z" fill="#F2453D" stroke="#F2453D"/><g data-part="lid"><path d="M5 27 V21 A5 5 0 0 1 10 16 H38 A5 5 0 0 1 43 21 V27 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M5 27 V21 A5 5 0 0 1 10 16 H38 A5 5 0 0 1 43 21 V27 Z" fill="#F2453D" stroke="#F2453D"/><path d="M16 16 V11 A4 4 0 0 1 20 7 H28 A4 4 0 0 1 32 11 V16" fill="none" stroke="#F2453D"/><g data-part="latchL"><path d="M15.5 24 L15.5 31" fill="none" stroke="#fff"/></g><g data-part="latchR"><path d="M32.5 24 L32.5 31" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {lid: null, latchL: "lid", latchR: "lid"},
  motion: [{verb: "open", part: "lid", hinge: [43, 27], angle: 9, latches: ["latchL", "latchR"], hold: 420, material: "hard"}],
};
