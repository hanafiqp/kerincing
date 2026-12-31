// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "tree-simple",
  label: "Tree simple",
  group: "Garden",
  story: "Tree shakes, a leaf drifts down",
  color: "#4DB85C",
  accent: "#B97A45",
  simple: "tree",
  line: `<g data-part="crown"><path class="s" d="M15 33 A9 9 0 0 1 11.5 16 A12.6 12.6 0 0 1 36.5 16 A9 9 0 0 1 33 33 Z"/></g><path d="M24 43.5 V21 M24 29 L30 23.5"/>`,
  glyph: `<g data-part="crown"><path class="b" d="M15 33 A9 9 0 0 1 11.5 16 A12.6 12.6 0 0 1 36.5 16 A9 9 0 0 1 33 33 Z"/></g><path class="i" d="M24 43.5 L24 32.5"/><path class="ko i" d="M24 32.5 L24 21"/><path class="ko i" d="M24 29 L30 23.5"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="crown"><path d="M15 33 A9 9 0 0 1 11.5 16 A12.6 12.6 0 0 1 36.5 16 A9 9 0 0 1 33 33 Z" fill="#4DB85C" stroke="#4DB85C"/></g><path d="M24 43.5 L24 32.5" fill="none" stroke="#4DB85C"/><path d="M24 32.5 L24 21" fill="none" stroke="#fff"/><path d="M24 29 L30 23.5" fill="none" stroke="#fff"/></g></svg>`,
  parts: {crown: null},
  motion: [{verb: "ring", sfx: "rustle", part: "crown", pivot: [24, 31], style: "rattle", amp: 3, tone: "none"}],
};
