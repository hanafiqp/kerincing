// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "file-zip-simple",
  label: "File ZIP simple",
  group: "File types",
  story: "Zips up tight",
  color: "#FFB52E",
  accent: "#B9C7E2",
  body: "paper",
  size: 0.45,
  simple: "file-zip",
  line: `<g data-part="page"><path class="s" d="M28 5.5 H14 A5 5 0 0 0 9 10.5 V37.5 A5 5 0 0 0 14 42.5 H34 A5 5 0 0 0 39 37.5 V16.5 Z"/><path d="M28 5.5 V16.5 H39"/></g><g data-part="band"><path class="s lt" d="M18.5 28 H21.5 A2.5 2.5 0 0 1 24 30.5 V33.5 A2.5 2.5 0 0 1 21.5 36 H18.5 A2.5 2.5 0 0 1 16 33.5 V30.5 A2.5 2.5 0 0 1 18.5 28 Z"/><path d="M20 12.5 V14 M20 20 V21.5"/></g>`,
  glyph: `<g data-part="page"><path class="b" d="M28 5.5 H14 A5 5 0 0 0 9 10.5 V37.5 A5 5 0 0 0 14 42.5 H34 A5 5 0 0 0 39 37.5 V16.5 Z"/><path class="ko i" d="M28 5.5 V16.5 H39"/></g><g data-part="band"><path class="ko i" d="M20 12.5 V14"/><path class="ko i" d="M20 20 V21.5"/><path class="ko i" d="M18.5 28 H21.5 A2.5 2.5 0 0 1 24 30.5 V33.5 A2.5 2.5 0 0 1 21.5 36 H18.5 A2.5 2.5 0 0 1 16 33.5 V30.5 A2.5 2.5 0 0 1 18.5 28 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="page"><path d="M28 5.5 H14 A5 5 0 0 0 9 10.5 V37.5 A5 5 0 0 0 14 42.5 H34 A5 5 0 0 0 39 37.5 V16.5 Z" fill="#FFB52E" stroke="#FFB52E"/><path d="M28 5.5 V16.5 H39" fill="none" stroke="#fff"/></g><g data-part="band"><path d="M20 12.5 V14" fill="none" stroke="#fff"/><path d="M20 20 V21.5" fill="none" stroke="#fff"/><path d="M18.5 28 H21.5 A2.5 2.5 0 0 1 24 30.5 V33.5 A2.5 2.5 0 0 1 21.5 36 H18.5 A2.5 2.5 0 0 1 16 33.5 V30.5 A2.5 2.5 0 0 1 18.5 28 Z" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {page: null, band: null},
  motion: [{verb: "press", part: "page", depth: 1.4, sfx: "none"}, {verb: "pop", part: "band", scale: 1.07, sfx: "rattle"}],
};
