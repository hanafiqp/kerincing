// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "hotel-building-simple",
  label: "Hotel simple",
  group: "Buildings",
  story: "Star sign pops, rooms light up",
  color: "#8B5CF6",
  simple: "hotel-building",
  line: `<path class="s" d="M8 42 V10 A4 4 0 0 1 12 6 H36 A4 4 0 0 1 40 10 V42"/><path d="M4 42 H44"/><g data-part="sign"><path d="M19 14 V26 M29 14 V26 M19 20 H29"/></g><path d="M20 42 V34 H28 V42"/>`,
  glyph: `<path class="b" d="M8 42 V10 A4 4 0 0 1 12 6 H36 A4 4 0 0 1 40 10 V42"/><path class="i" d="M4 42 H44"/><g data-part="sign"><path class="ko i" d="M19 14 V26"/><path class="ko i" d="M29 14 V26"/><path class="ko i" d="M19 20 H29"/></g><path class="ko i" d="M20 42 V34 H28 V42"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 42 V10 A4 4 0 0 1 12 6 H36 A4 4 0 0 1 40 10 V42" fill="#8B5CF6" stroke="#8B5CF6"/><path d="M4 42 H44" fill="none" stroke="#8B5CF6"/><g data-part="sign"><path d="M19 14 V26" fill="none" stroke="#fff"/><path d="M29 14 V26" fill="none" stroke="#fff"/><path d="M19 20 H29" fill="none" stroke="#fff"/></g><path d="M20 42 V34 H28 V42" fill="none" stroke="#fff"/></g></svg>`,
  parts: {sign: null},
  motion: [{verb: "pop", part: "sign", scale: 1.3, beats: 2, sfx: "sparkle"}],
};
