// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "globe-simple",
  label: "Globe simple",
  group: "Travel",
  story: "Folds and springs back",
  color: "#1FB5BA",
  simple: "globe",
  line: `<path class="s" d="M42 24 A18 18 0 0 1 24 42 A18 18 0 0 1 6 24 A18 18 0 0 1 24 6 A18 18 0 0 1 42 24 Z"/><path d="M6 24h36"/><g data-part="land"><path d="M24 6c5 5 7.5 11 7.5 18S29 37 24 42c-5-5-7.5-11-7.5-18S19 11 24 6Z"/></g>`,
  glyph: `<path class="b" d="M42 24 A18 18 0 0 1 24 42 A18 18 0 0 1 6 24 A18 18 0 0 1 24 6 A18 18 0 0 1 42 24 Z"/><g data-part="land"><path class="ko i" d="M24 6c5 5 7.5 11 7.5 18S29 37 24 42c-5-5-7.5-11-7.5-18S19 11 24 6Z"/></g><path class="ko i" d="M6 24h36"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M42 24 A18 18 0 0 1 24 42 A18 18 0 0 1 6 24 A18 18 0 0 1 24 6 A18 18 0 0 1 42 24 Z" fill="#1FB5BA" stroke="#1FB5BA"/><g data-part="land"><path d="M24 6c5 5 7.5 11 7.5 18S29 37 24 42c-5-5-7.5-11-7.5-18S19 11 24 6Z" fill="none" stroke="#fff"/></g><path d="M6 24h36" fill="none" stroke="#fff"/></g></svg>`,
  parts: {land: null},
  motion: [{verb: "open", part: "land", hinge: [24, 24], mode: "fold", axis: "x", fold: -0.6, hold: 60, sfx: "swoosh"}],
};
