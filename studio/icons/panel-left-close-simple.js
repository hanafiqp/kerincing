// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "panel-left-close-simple",
  label: "Panel left close simple",
  group: "Layout",
  story: "Panel tucks away",
  color: "#5B7CFF",
  accent: "#FFB52E",
  body: "ui",
  size: 0.8,
  simple: "panel-left-close",
  line: `<g data-part="frame"><path class="s" d="M10 6 H38 A5 5 0 0 1 43 11 V37 A5 5 0 0 1 38 42 H10 A5 5 0 0 1 5 37 V11 A5 5 0 0 1 10 6 Z"/></g><g data-part="bar"><path d="M18 6 V42"/></g><g data-part="tip"><path d="M33.5 18.5 L28 24 L33.5 29.5"/></g>`,
  glyph: `<g data-part="frame"><path class="b" d="M10 6 H38 A5 5 0 0 1 43 11 V37 A5 5 0 0 1 38 42 H10 A5 5 0 0 1 5 37 V11 A5 5 0 0 1 10 6 Z"/></g><g data-part="bar"><path class="ko i" d="M18 6 V42"/></g><g data-part="tip"><path class="ko i" d="M33.5 18.5 L28 24 L33.5 29.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="frame"><path d="M10 6 H38 A5 5 0 0 1 43 11 V37 A5 5 0 0 1 38 42 H10 A5 5 0 0 1 5 37 V11 A5 5 0 0 1 10 6 Z" fill="#5B7CFF" stroke="#5B7CFF"/></g><g data-part="bar"><path d="M18 6 V42" fill="none" stroke="#fff"/></g><g data-part="tip"><path d="M33.5 18.5 L28 24 L33.5 29.5" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {frame: null, bar: null, tip: null},
  motion: [{verb: "slide", part: "bar", by: [1.8, 0], hold: 50, material: "zip", sfx: "shrink"}, {verb: "slide", part: "tip", by: [-1.6, 0], hold: 120, sfx: "none"}],
};
