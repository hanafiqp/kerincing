// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "panel-bottom-simple",
  label: "Bottom panel simple",
  group: "Layout",
  story: "Bottom panel drops away and rises back",
  color: "#A35CF0",
  accent: "#FFB84D",
  body: "ui",
  size: 1.6,
  simple: "panel-bottom",
  line: `<path class="s" d="M10 7 H38 A5 5 0 0 1 43 12 V36 A5 5 0 0 1 38 41 H10 A5 5 0 0 1 5 36 V12 A5 5 0 0 1 10 7 Z"/><g data-part="panel"><path d="M5 28.5 H43 V36 A5 5 0 0 1 38 41 H10 A5 5 0 0 1 5 36 V28.5 Z"/></g><g data-part="chevron"><path d="M19 15.5 L24 20.5 L29 15.5"/></g>`,
  glyph: `<path class="b" d="M10 7 H38 A5 5 0 0 1 43 12 V36 A5 5 0 0 1 38 41 H10 A5 5 0 0 1 5 36 V12 A5 5 0 0 1 10 7 Z"/><g data-part="panel"><path class="ko i" d="M5 28.5 H43 V36 A5 5 0 0 1 38 41 H10 A5 5 0 0 1 5 36 V28.5 Z"/></g><g data-part="chevron"><path class="ko i" d="M19 15.5 L24 20.5 L29 15.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10 7 H38 A5 5 0 0 1 43 12 V36 A5 5 0 0 1 38 41 H10 A5 5 0 0 1 5 36 V12 A5 5 0 0 1 10 7 Z" fill="#A35CF0" stroke="#A35CF0"/><g data-part="panel"><path d="M5 28.5 H43 V36 A5 5 0 0 1 38 41 H10 A5 5 0 0 1 5 36 V28.5 Z" fill="none" stroke="#fff"/></g><g data-part="chevron"><path d="M19 15.5 L24 20.5 L29 15.5" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {panel: null, chevron: null},
  motion: [{verb: "open", part: "panel", hinge: [24, 41], mode: "fold", axis: "y", fold: 0, hold: 300, sfx: "latch"}, {verb: "open", part: "chevron", hinge: [24, 18], angle: 180, hold: 300, sfx: "none"}],
};
