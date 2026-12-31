// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "key-simple",
  label: "Key simple",
  group: "Security",
  story: "Slides out and back, then swings",
  color: "#F97316",
  simple: "key",
  line: `<g data-part="key"><g data-part="turn"><path class="liq" d="M24.5 32.5 A9.5 9.5 0 0 1 15 42 A9.5 9.5 0 0 1 5.5 32.5 A9.5 9.5 0 0 1 15 23 A9.5 9.5 0 0 1 24.5 32.5 Z"/><path class="liq" d="M22 25.8 L42 6 M33.5 14.5 L40 21"/></g></g>`,
  glyph: `<g data-part="key"><g data-part="turn"><path class="i o" d="M24.5 32.5 A9.5 9.5 0 0 1 15 42 A9.5 9.5 0 0 1 5.5 32.5 A9.5 9.5 0 0 1 15 23 A9.5 9.5 0 0 1 24.5 32.5 Z"/><path class="i o" d="M22 25.8 L42 6"/><path class="i o" d="M33.5 14.5 L40 21"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="key"><g data-part="turn"><path d="M24.5 32.5 A9.5 9.5 0 0 1 15 42 A9.5 9.5 0 0 1 5.5 32.5 A9.5 9.5 0 0 1 15 23 A9.5 9.5 0 0 1 24.5 32.5 Z" fill="none" stroke="#F97316" stroke-width="4.8"/><path d="M22 25.8 L42 6" fill="none" stroke="#F97316" stroke-width="4.8"/><path d="M33.5 14.5 L40 21" fill="none" stroke="#F97316" stroke-width="4.8"/></g></g></g></svg>`,
  parts: {key: null, turn: "key"},
  motion: [{verb: "slide", part: "key", by: [2, -2], hold: 700, material: "switch"}, {verb: "ring", part: "turn", pivot: [15, 32.5], amp: 10, cycles: 1, tone: "none", sfx: "shutter", delay: 150}],
};
