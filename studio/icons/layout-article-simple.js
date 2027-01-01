// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "layout-article-simple",
  label: "Layout article simple",
  group: "Page layouts",
  story: "One wide column",
  color: "#4B5BD6",
  accent: "#FFB52E",
  body: "ui",
  size: 1,
  simple: "layout-article",
  line: `<g data-part="frame"><path class="s" d="M10 6 H38 A5 5 0 0 1 43 11 V37 A5 5 0 0 1 38 42 H10 A5 5 0 0 1 5 37 V11 A5 5 0 0 1 10 6 Z"/></g><g data-part="main"><path d="M14 15.5 H34 M14 24 H34 M14 32.5 H25"/></g>`,
  glyph: `<g data-part="frame"><path class="b" d="M10 6 H38 A5 5 0 0 1 43 11 V37 A5 5 0 0 1 38 42 H10 A5 5 0 0 1 5 37 V11 A5 5 0 0 1 10 6 Z"/></g><g data-part="main"><path class="ko i" d="M14 15.5 H34"/><path class="ko i" d="M14 24 H34"/><path class="ko i" d="M14 32.5 H25"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="frame"><path d="M10 6 H38 A5 5 0 0 1 43 11 V37 A5 5 0 0 1 38 42 H10 A5 5 0 0 1 5 37 V11 A5 5 0 0 1 10 6 Z" fill="#4B5BD6" stroke="#4B5BD6"/></g><g data-part="main"><path d="M14 15.5 H34" fill="none" stroke="#fff"/><path d="M14 24 H34" fill="none" stroke="#fff"/><path d="M14 32.5 H25" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {frame: null, main: null},
  motion: [{verb: "slide", part: "main", by: [2, 0], hold: 50, sfx: "write"}],
};
