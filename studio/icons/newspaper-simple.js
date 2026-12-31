// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "newspaper-simple",
  label: "Newspaper simple",
  group: "Concierge",
  story: "Page turns over the fold",
  color: "#3F7BF2",
  body: "paper",
  size: 1.2,
  simple: "newspaper",
  line: `<g data-part="page"><path class="s" d="M34 37V13a4 4 0 0 0-4-4H11a4 4 0 0 0-4 4v23a5 5 0 0 0 5 5h26"/><path d="M34 19h8v18a4 4 0 0 1-8 0"/><path d="M15 18h11 M15 25.5h11 M15 33h6"/></g>`,
  glyph: `<g data-part="page"><path class="b" d="M34 37V13a4 4 0 0 0-4-4H11a4 4 0 0 0-4 4v23a5 5 0 0 0 5 5h26"/><path class="i" d="M34 19h8v18a4 4 0 0 1-8 0"/><path class="ko i" d="M15 18h11"/><path class="ko i" d="M15 25.5h11"/><path class="ko i" d="M15 33h6"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="page"><path d="M34 37V13a4 4 0 0 0-4-4H11a4 4 0 0 0-4 4v23a5 5 0 0 0 5 5h26" fill="#3F7BF2" stroke="#3F7BF2"/><path d="M34 19h8v18a4 4 0 0 1-8 0" fill="none" stroke="#3F7BF2"/><path d="M15 18h11" fill="none" stroke="#fff"/><path d="M15 25.5h11" fill="none" stroke="#fff"/><path d="M15 33h6" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {page: null},
  motion: [{verb: "open", part: "page", hinge: [24, 24], mode: "fold", axis: "x", fold: 0.6, hold: 260, material: "paper", sfx: "rustle"}],
};
