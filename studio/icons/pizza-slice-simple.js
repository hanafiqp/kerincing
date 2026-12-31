// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "pizza-slice-simple",
  label: "Pizza slice simple",
  group: "Food",
  story: "Cheese stretches",
  color: "#FFBE2E",
  accent: "#FF8A3D",
  body: "food",
  size: 0.6,
  simple: "pizza-slice",
  line: `<g data-part="slice"><path class="s" d="M5.5 13.5 C16.5 4.5 31.5 4.5 42.5 13.5 L24 43 Z"/><path d="M10 20.7 C18.5 14.2 29.5 14.2 38 20.7"/><circle class="pt" cx="20" cy="24.6" r="2.4"/><circle class="pt" cx="28" cy="26" r="2.4"/><circle class="pt" cx="23.5" cy="33" r="2.4"/></g>`,
  glyph: `<g data-part="slice"><path class="b" d="M5.5 13.5 C16.5 4.5 31.5 4.5 42.5 13.5 L24 43 Z"/><path class="ko i" d="M10 20.7 C18.5 14.2 29.5 14.2 38 20.7"/><circle class="ko pt" cx="20" cy="24.6" r="2.4"/><circle class="ko pt" cx="28" cy="26" r="2.4"/><circle class="ko pt" cx="23.5" cy="33" r="2.4"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="slice"><path d="M5.5 13.5 C16.5 4.5 31.5 4.5 42.5 13.5 L24 43 Z" fill="#FFBE2E" stroke="#FFBE2E"/><path d="M10 20.7 C18.5 14.2 29.5 14.2 38 20.7" fill="none" stroke="#fff"/><circle cx="20" cy="24.6" r="2.4" fill="#fff"/><circle cx="28" cy="26" r="2.4" fill="#fff"/><circle cx="23.5" cy="33" r="2.4" fill="#fff"/></g></g></svg>`,
  parts: {slice: null},
  motion: [{verb: "slide", part: "slice", by: [0, 3], hold: 50, sfx: "sizzle"}],
};
