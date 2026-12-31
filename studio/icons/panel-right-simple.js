// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "panel-right-simple",
  label: "Right panel simple",
  group: "Layout",
  story: "Right panel tucks away and slides back",
  color: "#FF7A45",
  accent: "#7FE0D0",
  body: "ui",
  size: 1.5,
  simple: "panel-right",
  line: `<path class="s" d="M10 7 H38 A5 5 0 0 1 43 12 V36 A5 5 0 0 1 38 41 H10 A5 5 0 0 1 5 36 V12 A5 5 0 0 1 10 7 Z"/><g data-part="panel"><path d="M30 7 H38 A5 5 0 0 1 43 12 V36 A5 5 0 0 1 38 41 H30 V7 Z"/></g><g data-part="chevron"><path d="M15.5 19 L20.5 24 L15.5 29"/></g>`,
  glyph: `<path class="b" d="M10 7 H38 A5 5 0 0 1 43 12 V36 A5 5 0 0 1 38 41 H10 A5 5 0 0 1 5 36 V12 A5 5 0 0 1 10 7 Z"/><g data-part="panel"><path class="ko i" d="M30 7 H38 A5 5 0 0 1 43 12 V36 A5 5 0 0 1 38 41 H30 V7 Z"/></g><g data-part="chevron"><path class="ko i" d="M15.5 19 L20.5 24 L15.5 29"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10 7 H38 A5 5 0 0 1 43 12 V36 A5 5 0 0 1 38 41 H10 A5 5 0 0 1 5 36 V12 A5 5 0 0 1 10 7 Z" fill="#FF7A45" stroke="#FF7A45"/><g data-part="panel"><path d="M30 7 H38 A5 5 0 0 1 43 12 V36 A5 5 0 0 1 38 41 H30 V7 Z" fill="none" stroke="#fff"/></g><g data-part="chevron"><path d="M15.5 19 L20.5 24 L15.5 29" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {panel: null, chevron: null},
  motion: [{verb: "open", part: "panel", hinge: [43, 24], mode: "fold", axis: "x", fold: 0, hold: 300, sfx: "latch"}, {verb: "open", part: "chevron", hinge: [18, 24], angle: 180, hold: 300, sfx: "none"}],
};
