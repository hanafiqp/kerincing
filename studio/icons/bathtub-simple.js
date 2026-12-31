// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bathtub-simple",
  label: "Bathtub simple",
  group: "Room",
  story: "Lights up, then slides out and back",
  color: "#FF9F43",
  accent: "#4fb3ee",
  simple: "bathtub",
  line: `<path class="s" d="M7.5 25 V29.5 A9.5 9.5 0 0 0 17 39 H31 A9.5 9.5 0 0 0 40.5 29.5 V25"/><path d="M4.5 25 H43.5 M14 39 L12.5 43 M34 39 L35.5 43"/><path d="M10.5 25 V11 A5.75 5.75 0 0 1 22 11"/><g data-part="water"><circle class="pt" cx="22" cy="17.6" r="2.4"/></g>`,
  glyph: `<path class="b" d="M7.5 25 V29.5 A9.5 9.5 0 0 0 17 39 H31 A9.5 9.5 0 0 0 40.5 29.5 V25"/><path class="i" d="M14 39 L12.5 43"/><path class="i" d="M34 39 L35.5 43"/><path class="i" d="M10.5 25 V11 A5.75 5.75 0 0 1 22 11"/><g data-part="water"><circle class="pt" cx="22" cy="17.6" r="2.4"/></g><path class="ko i" d="M4.5 25 H43.5"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7.5 25 V29.5 A9.5 9.5 0 0 0 17 39 H31 A9.5 9.5 0 0 0 40.5 29.5 V25" fill="#FF9F43" stroke="#FF9F43"/><path d="M14 39 L12.5 43" fill="none" stroke="#FF9F43"/><path d="M34 39 L35.5 43" fill="none" stroke="#FF9F43"/><path d="M10.5 25 V11 A5.75 5.75 0 0 1 22 11" fill="none" stroke="#FF9F43"/><g data-part="water"><circle cx="22" cy="17.6" r="2.4" fill="#FF9F43"/></g><path d="M4.5 25 H43.5" fill="none" stroke="#fff"/></g></svg>`,
  parts: {water: null},
  motion: [{verb: "light", glow: "water", blink: 2, hold: 600, tone: "none", sfx: "water"}, {verb: "slide", part: "water", by: [0, 2], hold: 700, material: "none"}],
};
