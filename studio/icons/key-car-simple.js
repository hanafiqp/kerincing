// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "key-car-simple",
  label: "Key car simple",
  group: "Locks & keys",
  story: "Key jingles, car drives off",
  color: "#F97316",
  accent: "#5B7CFF",
  body: "metal",
  size: 0.4,
  simple: "key-car",
  line: `<g data-part="mark"><path class="s ac" d="M31 35 H42 A2.4 2.4 0 0 1 44.4 37.4 V41.8 H28.6 V37.4 A2.4 2.4 0 0 1 31 35 Z"/><path class="liq" d="M31.4 35 L33 29.6 H40 L41.6 35 M31.2 41.8 V44.8 M41.8 41.8 V44.8"/></g><g data-part="base"><path d="M21.44 28.88 A8.36 8.36 0 0 1 13.08 37.24 A8.36 8.36 0 0 1 4.72 28.88 A8.36 8.36 0 0 1 13.08 20.52 A8.36 8.36 0 0 1 21.44 28.88 Z"/><path d="M19.24 22.98 L36.84 5.56 M29.36 13.04 L35.08 18.76"/></g>`,
  glyph: `<g data-part="mark"><path class="b" d="M31 35 H42 A2.4 2.4 0 0 1 44.4 37.4 V41.8 H28.6 V37.4 A2.4 2.4 0 0 1 31 35 Z"/><path class="i" d="M31.4 35 L33 29.6 H40 L41.6 35"/><path class="i" d="M31.2 41.8 V44.8"/><path class="i" d="M41.8 41.8 V44.8"/></g><g data-part="base"><path class="i" d="M21.44 28.88 A8.36 8.36 0 0 1 13.08 37.24 A8.36 8.36 0 0 1 4.72 28.88 A8.36 8.36 0 0 1 13.08 20.52 A8.36 8.36 0 0 1 21.44 28.88 Z"/><path class="i" d="M19.24 22.98 L36.84 5.56"/><path class="i" d="M29.36 13.04 L35.08 18.76"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="mark"><path d="M31 35 H42 A2.4 2.4 0 0 1 44.4 37.4 V41.8 H28.6 V37.4 A2.4 2.4 0 0 1 31 35 Z" fill="#5B7CFF" stroke="#5B7CFF"/><path d="M31.4 35 L33 29.6 H40 L41.6 35" fill="none" stroke="#5B7CFF"/><path d="M31.2 41.8 V44.8" fill="none" stroke="#5B7CFF"/><path d="M41.8 41.8 V44.8" fill="none" stroke="#5B7CFF"/></g><g data-part="base"><path d="M21.44 28.88 A8.36 8.36 0 0 1 13.08 37.24 A8.36 8.36 0 0 1 4.72 28.88 A8.36 8.36 0 0 1 13.08 20.52 A8.36 8.36 0 0 1 21.44 28.88 Z" fill="none" stroke="#F97316"/><path d="M19.24 22.98 L36.84 5.56" fill="none" stroke="#F97316"/><path d="M29.36 13.04 L35.08 18.76" fill="none" stroke="#F97316"/></g></g></svg>`,
  parts: {mark: null, base: null},
  motion: [{verb: "ring", pivot: [10, 24], amp: 8, cycles: 1, tone: "none", sfx: "jingle", part: "base"}, {part: "mark", verb: "slide", by: [2.8, 0], hold: 70, sfx: "engine", delay: 150}],
};
