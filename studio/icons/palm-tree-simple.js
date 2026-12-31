// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "palm-tree-simple",
  label: "Palm tree simple",
  group: "Weather & nature",
  story: "Palm sways, fronds swish behind",
  color: "#2DB46A",
  simple: "palm-tree",
  line: `<g data-part="tree"><path class="liq" d="M24.5 18c2.5 8 2 16-1.5 24"/><g data-part="fronds"><path class="liq" d="M24.5 18C20 10 12 9 7 15.5 M24.5 18c-6.5-1-11 3-11 10 M24.5 18c3-8 11-10 16.5-3.5 M24.5 18c7-1 12 3 12 10"/></g></g><path class="liq" d="M13 42h22"/>`,
  glyph: `<g data-part="tree"><path class="i o" d="M24.5 18c2.5 8 2 16-1.5 24"/><g data-part="fronds"><path class="i o" d="M24.5 18C20 10 12 9 7 15.5"/><path class="i o" d="M24.5 18c-6.5-1-11 3-11 10"/><path class="i o" d="M24.5 18c3-8 11-10 16.5-3.5"/><path class="i o" d="M24.5 18c7-1 12 3 12 10"/></g></g><path class="i o" d="M13 42h22"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="tree"><path d="M24.5 18c2.5 8 2 16-1.5 24" fill="none" stroke="#2DB46A" stroke-width="4.8"/><g data-part="fronds"><path d="M24.5 18C20 10 12 9 7 15.5" fill="none" stroke="#2DB46A" stroke-width="4.8"/><path d="M24.5 18c-6.5-1-11 3-11 10" fill="none" stroke="#2DB46A" stroke-width="4.8"/><path d="M24.5 18c3-8 11-10 16.5-3.5" fill="none" stroke="#2DB46A" stroke-width="4.8"/><path d="M24.5 18c7-1 12 3 12 10" fill="none" stroke="#2DB46A" stroke-width="4.8"/></g></g><path d="M13 42h22" fill="none" stroke="#2DB46A" stroke-width="4.8"/></g></svg>`,
  parts: {tree: null, fronds: "tree"},
  motion: [{verb: "ring", part: "tree", pivot: [23, 42], amp: 4, cycles: 3, tone: "none", sfx: "rustle", lag: {part: "fronds", pivot: [24.5, 18], amp: 8}}],
};
