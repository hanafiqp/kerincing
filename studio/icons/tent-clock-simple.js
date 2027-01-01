// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "tent-clock-simple",
  label: "Tent clock simple",
  group: "Stock & transport actions",
  story: "Canvas flaps, hands tick",
  color: "#3AA857",
  accent: "#B98CFF",
  body: "cloth",
  size: 1.8,
  simple: "tent-clock",
  line: `<g data-part="base"><path class="s n" d="M28.51 20.55 L21 7.76 L4.72 35.48 L19.52 35.48 L19.7 34.75 L19.89 32.6 L20.18 31.18 L20.87 29.13 L21.84 27.2 L23.07 25.42 L24.54 23.83 L26.23 22.47 L28.08 21.35 Z"/><path d="M28.7 20.87 L21 7.76 L4.72 35.48 L19.38 35.48"/><path d="M21 22.28 l-7.04 13.2"/><path d="M21 22.28 L22.76 25.58"/></g><g data-part="mark"><path class="s ac" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><g data-part="hands"><path d="M35 30.8 V35.4 L38 37.4"/></g></g>`,
  glyph: `<g data-part="base"><path class="b" d="M21 7.76 L4.72 35.48 h32.56 Z"/><path class="ko i" d="M21 22.28 l-7.04 13.2"/><path class="ko i" d="M21 22.28 l7.04 13.2"/></g><path class="gap b" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><path class="gap i" d="M35 30.8 V35.4 L38 37.4"/><g data-part="mark"><path class="i" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><g data-part="hands"><path class="i" d="M35 30.8 V35.4 L38 37.4"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M21 7.76 L4.72 35.48 h32.56 Z" fill="#3AA857" stroke="#3AA857"/><path d="M21 22.28 l-7.04 13.2" fill="none" stroke="#fff"/><path d="M21 22.28 l7.04 13.2" fill="none" stroke="#fff"/></g><path d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M35 30.8 V35.4 L38 37.4" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z" fill="none" stroke="#B98CFF"/><g data-part="hands"><path d="M35 30.8 V35.4 L38 37.4" fill="none" stroke="#B98CFF"/></g></g></g></svg>`,
  parts: {base: null, mark: null, hands: "mark"},
  motion: [{verb: "press", depth: 1.6, sfx: "wind", part: "base"}, {verb: "spin", part: "hands", pivot: [36.5, 36.5], style: "tick", step: 90, steps: 4, delay: 50}],
};
