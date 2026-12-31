// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "square-simple",
  label: "Square simple",
  group: "Basics",
  story: "Tips onto a corner",
  color: "#FF8F4A",
  body: "wood",
  size: 1,
  simple: "square",
  line: `<g data-part="sign"><path class="s" d="M13 6 H35 A7 7 0 0 1 42 13 V35 A7 7 0 0 1 35 42 H13 A7 7 0 0 1 6 35 V13 A7 7 0 0 1 13 6 Z"/></g>`,
  glyph: `<g data-part="sign"><path class="b" d="M13 6 H35 A7 7 0 0 1 42 13 V35 A7 7 0 0 1 35 42 H13 A7 7 0 0 1 6 35 V13 A7 7 0 0 1 13 6 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="sign"><path d="M13 6 H35 A7 7 0 0 1 42 13 V35 A7 7 0 0 1 35 42 H13 A7 7 0 0 1 6 35 V13 A7 7 0 0 1 13 6 Z" fill="#FF8F4A" stroke="#FF8F4A"/></g></g></svg>`,
  parts: {sign: null},
  motion: [{verb: "ring", part: "sign", pivot: [24, 24], amp: 14, cycles: 1, tone: "none", sfx: "corners"}],
};
