// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "car-simple",
  label: "Car simple",
  group: "Transport",
  story: "Shakes, then slides out and back",
  color: "#E5484D",
  body: "metal",
  size: 2.6,
  simple: "car",
  line: `<g data-part="car"><g data-part="body"><path class="s" d="M9.5 35H8a3 3 0 0 1-3-3v-5.5a5 5 0 0 1 4.2-4.9l3.3-.6 4.3-7.2A6 6 0 0 1 22 11h6.2a6 6 0 0 1 4.9 2.5l5.4 7.7 1 .3a4.8 4.8 0 0 1 3.5 4.6V32a3 3 0 0 1-3 3h-1.5"/><path d="M19 35h10"/><path d="M13 21.3h25"/></g><path class="s" d="M18.9 35 A4.7 4.7 0 0 1 14.2 39.7 A4.7 4.7 0 0 1 9.5 35 A4.7 4.7 0 0 1 14.2 30.3 A4.7 4.7 0 0 1 18.9 35 Z"/><path class="s" d="M38.5 35 A4.7 4.7 0 0 1 33.8 39.7 A4.7 4.7 0 0 1 29.1 35 A4.7 4.7 0 0 1 33.8 30.3 A4.7 4.7 0 0 1 38.5 35 Z"/></g>`,
  glyph: `<g data-part="car"><g data-part="body"><path class="b" d="M9.5 35H8a3 3 0 0 1-3-3v-5.5a5 5 0 0 1 4.2-4.9l3.3-.6 4.3-7.2A6 6 0 0 1 22 11h6.2a6 6 0 0 1 4.9 2.5l5.4 7.7 1 .3a4.8 4.8 0 0 1 3.5 4.6V32a3 3 0 0 1-3 3h-1.5 Z"/><path class="i" d="M19 35h10"/><path class="ko i" d="M13 21.3h25"/></g><path class="gap b" d="M18.9 35 A4.7 4.7 0 0 1 14.2 39.7 A4.7 4.7 0 0 1 9.5 35 A4.7 4.7 0 0 1 14.2 30.3 A4.7 4.7 0 0 1 18.9 35 Z"/><path class="b" d="M18.9 35 A4.7 4.7 0 0 1 14.2 39.7 A4.7 4.7 0 0 1 9.5 35 A4.7 4.7 0 0 1 14.2 30.3 A4.7 4.7 0 0 1 18.9 35 Z"/><path class="gap b" d="M38.5 35 A4.7 4.7 0 0 1 33.8 39.7 A4.7 4.7 0 0 1 29.1 35 A4.7 4.7 0 0 1 33.8 30.3 A4.7 4.7 0 0 1 38.5 35 Z"/><path class="b" d="M38.5 35 A4.7 4.7 0 0 1 33.8 39.7 A4.7 4.7 0 0 1 29.1 35 A4.7 4.7 0 0 1 33.8 30.3 A4.7 4.7 0 0 1 38.5 35 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="car"><g data-part="body"><path d="M9.5 35H8a3 3 0 0 1-3-3v-5.5a5 5 0 0 1 4.2-4.9l3.3-.6 4.3-7.2A6 6 0 0 1 22 11h6.2a6 6 0 0 1 4.9 2.5l5.4 7.7 1 .3a4.8 4.8 0 0 1 3.5 4.6V32a3 3 0 0 1-3 3h-1.5 Z" fill="#E5484D" stroke="#E5484D"/><path d="M19 35h10" fill="none" stroke="#E5484D"/><path d="M13 21.3h25" fill="none" stroke="#fff"/></g><path d="M18.9 35 A4.7 4.7 0 0 1 14.2 39.7 A4.7 4.7 0 0 1 9.5 35 A4.7 4.7 0 0 1 14.2 30.3 A4.7 4.7 0 0 1 18.9 35 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M18.9 35 A4.7 4.7 0 0 1 14.2 39.7 A4.7 4.7 0 0 1 9.5 35 A4.7 4.7 0 0 1 14.2 30.3 A4.7 4.7 0 0 1 18.9 35 Z" fill="#E5484D" stroke="#E5484D"/><path d="M38.5 35 A4.7 4.7 0 0 1 33.8 39.7 A4.7 4.7 0 0 1 29.1 35 A4.7 4.7 0 0 1 33.8 30.3 A4.7 4.7 0 0 1 38.5 35 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M38.5 35 A4.7 4.7 0 0 1 33.8 39.7 A4.7 4.7 0 0 1 29.1 35 A4.7 4.7 0 0 1 33.8 30.3 A4.7 4.7 0 0 1 38.5 35 Z" fill="#E5484D" stroke="#E5484D"/></g></g></svg>`,
  parts: {car: null, body: "car"},
  motion: [{verb: "ring", part: "body", pivot: [24, 35], style: "rattle", amp: 1.4, tone: "none", sfx: "engine"}, {verb: "slide", part: "car", by: [2.6, 0], hold: 260, delay: 420, sfx: "none"}],
};
