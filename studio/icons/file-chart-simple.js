// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "file-chart-simple",
  label: "File chart simple",
  group: "File actions",
  story: "Page lifts, bars grow",
  color: "#4D8BF5",
  body: "paper",
  size: 0.9,
  simple: "file-chart",
  line: `<g data-part="page"><path class="s" d="M28 5.5 H14 A5 5 0 0 0 9 10.5 V37.5 A5 5 0 0 0 14 42.5 H34 A5 5 0 0 0 39 37.5 V16.5 Z"/><path d="M28 5.5 V16.5 H39"/><g data-part="mark"><g data-part="bar1"><path d="M16.7 30 V35"/></g><g data-part="bar2"><path d="M24 23 V35"/></g><g data-part="bar3"><path d="M31.3 27 V35"/></g></g></g>`,
  glyph: `<g data-part="page"><path class="b" d="M28 5.5 H14 A5 5 0 0 0 9 10.5 V37.5 A5 5 0 0 0 14 42.5 H34 A5 5 0 0 0 39 37.5 V16.5 Z"/><g data-part="mark"><g data-part="bar1"><path class="ko i" d="M16.7 30 V35"/></g><g data-part="bar2"><path class="ko i" d="M24 23 V35"/></g><g data-part="bar3"><path class="ko i" d="M31.3 27 V35"/></g></g><path class="ko i" d="M28 5.5 V16.5 H39"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="page"><path d="M28 5.5 H14 A5 5 0 0 0 9 10.5 V37.5 A5 5 0 0 0 14 42.5 H34 A5 5 0 0 0 39 37.5 V16.5 Z" fill="#4D8BF5" stroke="#4D8BF5"/><g data-part="mark"><g data-part="bar1"><path d="M16.7 30 V35" fill="none" stroke="#fff"/></g><g data-part="bar2"><path d="M24 23 V35" fill="none" stroke="#fff"/></g><g data-part="bar3"><path d="M31.3 27 V35" fill="none" stroke="#fff"/></g></g><path d="M28 5.5 V16.5 H39" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {page: null, mark: "page", bar1: "mark", bar2: "mark", bar3: "mark"},
  motion: [{verb: "slide", part: "page", by: [0, -2.5], hold: 60, sfx: "rustle"}, {verb: "pop", part: "bar1", scale: 1.35, origin: "50% 100%", delay: 150, sfx: "count"}, {verb: "pop", part: "bar2", scale: 1.35, origin: "50% 100%", delay: 260, sfx: "none"}, {verb: "pop", part: "bar3", scale: 1.35, origin: "50% 100%", delay: 370, sfx: "none"}],
};
