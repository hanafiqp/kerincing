// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "headphones-simple",
  label: "Headphones simple",
  group: "Office & tech",
  story: "Bob to the beat, sound flows out",
  color: "#C026D3",
  simple: "headphones",
  line: `<g data-part="phones"><path class="s" d="M38 27 H39 A4 4 0 0 1 43 31 V38 A4 4 0 0 1 39 42 H38 A4 4 0 0 1 34 38 V31 A4 4 0 0 1 38 27 Z"/><path class="s" d="M9 27 H10 A4 4 0 0 1 14 31 V38 A4 4 0 0 1 10 42 H9 A4 4 0 0 1 5 38 V31 A4 4 0 0 1 9 27 Z"/><path d="M5 32 V25 A19 19 0 0 1 43 25 V32"/></g>`,
  glyph: `<g data-part="phones"><path class="b" d="M38 27 H39 A4 4 0 0 1 43 31 V38 A4 4 0 0 1 39 42 H38 A4 4 0 0 1 34 38 V31 A4 4 0 0 1 38 27 Z"/><path class="b" d="M9 27 H10 A4 4 0 0 1 14 31 V38 A4 4 0 0 1 10 42 H9 A4 4 0 0 1 5 38 V31 A4 4 0 0 1 9 27 Z"/><path class="i" d="M5 32 V25 A19 19 0 0 1 43 25 V32"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="phones"><path d="M38 27 H39 A4 4 0 0 1 43 31 V38 A4 4 0 0 1 39 42 H38 A4 4 0 0 1 34 38 V31 A4 4 0 0 1 38 27 Z" fill="#C026D3" stroke="#C026D3"/><path d="M9 27 H10 A4 4 0 0 1 14 31 V38 A4 4 0 0 1 10 42 H9 A4 4 0 0 1 5 38 V31 A4 4 0 0 1 9 27 Z" fill="#C026D3" stroke="#C026D3"/><path d="M5 32 V25 A19 19 0 0 1 43 25 V32" fill="none" stroke="#C026D3"/></g></g></svg>`,
  parts: {phones: null},
  motion: [{verb: "ring", sfx: "music", part: "phones", pivot: [24, 7], style: "swing", amp: 6, cycles: 3, pitch: 659}],
};
