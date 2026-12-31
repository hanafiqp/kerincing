// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "sofa-simple",
  label: "Sofa simple",
  group: "Home & furniture",
  story: "Pops",
  color: "#4C7DF0",
  accent: "#FFC23D",
  simple: "sofa",
  line: `<path class="s" d="M14 29 V25.5 A4.75 4.75 0 0 0 4.5 25.5 V32.5 A4 4 0 0 0 8.5 36.5 H39.5 A4 4 0 0 0 43.5 32.5 V25.5 A4.75 4.75 0 0 0 34 25.5 V29 Z"/><g data-part="back"><path class="s" d="M9.5 21 V15 A5 5 0 0 1 14.5 10 H33.5 A5 5 0 0 1 38.5 15 V21"/><path d="M24 10 V29"/></g><path d="M10.5 36.5 V40.5 M37.5 36.5 V40.5"/>`,
  glyph: `<path class="b" d="M14 29 V25.5 A4.75 4.75 0 0 0 4.5 25.5 V32.5 A4 4 0 0 0 8.5 36.5 H39.5 A4 4 0 0 0 43.5 32.5 V25.5 A4.75 4.75 0 0 0 34 25.5 V29 Z"/><g data-part="back"><path class="b" d="M9.5 21 V15 A5 5 0 0 1 14.5 10 H33.5 A5 5 0 0 1 38.5 15 V21"/><path class="i" d="M24 21 L24 29"/><path class="ko i" d="M24 10 L24 21"/></g><path class="i" d="M10.5 36.5 V40.5"/><path class="i" d="M37.5 36.5 V40.5"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 29 V25.5 A4.75 4.75 0 0 0 4.5 25.5 V32.5 A4 4 0 0 0 8.5 36.5 H39.5 A4 4 0 0 0 43.5 32.5 V25.5 A4.75 4.75 0 0 0 34 25.5 V29 Z" fill="#4C7DF0" stroke="#4C7DF0"/><g data-part="back"><path d="M9.5 21 V15 A5 5 0 0 1 14.5 10 H33.5 A5 5 0 0 1 38.5 15 V21" fill="#4C7DF0" stroke="#4C7DF0"/><path d="M24 21 L24 29" fill="none" stroke="#4C7DF0"/><path d="M24 10 L24 21" fill="none" stroke="#fff"/></g><path d="M10.5 36.5 V40.5" fill="none" stroke="#4C7DF0"/><path d="M37.5 36.5 V40.5" fill="none" stroke="#4C7DF0"/></g></svg>`,
  parts: {back: null},
  motion: [{verb: "pop", part: "back", scale: 1.07, origin: "50% 100%", beats: 2, gap: 90, tone: "beat"}],
};
