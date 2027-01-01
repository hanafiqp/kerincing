// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "panel-bottom-close-simple",
  label: "Panel bottom close simple",
  group: "Layout",
  story: "Panel tucks away",
  color: "#FF8F4A",
  accent: "#FFB52E",
  body: "ui",
  size: 0.8,
  simple: "panel-bottom-close",
  line: `<g data-part="frame"><path class="s" d="M10 6 H38 A5 5 0 0 1 43 11 V37 A5 5 0 0 1 38 42 H10 A5 5 0 0 1 5 37 V11 A5 5 0 0 1 10 6 Z"/></g><g data-part="bar"><path d="M5 30.5 H43"/></g><g data-part="tip"><path d="M18.5 15.5 L24 21 L29.5 15.5"/></g>`,
  glyph: `<g data-part="frame"><path class="b" d="M10 6 H38 A5 5 0 0 1 43 11 V37 A5 5 0 0 1 38 42 H10 A5 5 0 0 1 5 37 V11 A5 5 0 0 1 10 6 Z"/></g><g data-part="bar"><path class="ko i" d="M5 30.5 H43"/></g><g data-part="tip"><path class="ko i" d="M18.5 15.5 L24 21 L29.5 15.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="frame"><path d="M10 6 H38 A5 5 0 0 1 43 11 V37 A5 5 0 0 1 38 42 H10 A5 5 0 0 1 5 37 V11 A5 5 0 0 1 10 6 Z" fill="#FF8F4A" stroke="#FF8F4A"/></g><g data-part="bar"><path d="M5 30.5 H43" fill="none" stroke="#fff"/></g><g data-part="tip"><path d="M18.5 15.5 L24 21 L29.5 15.5" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {frame: null, bar: null, tip: null},
  motion: [{verb: "slide", part: "bar", by: [0, -1.8], hold: 50, material: "zip", sfx: "shrink"}, {verb: "slide", part: "tip", by: [0, 1.6], hold: 120, sfx: "none"}],
};
