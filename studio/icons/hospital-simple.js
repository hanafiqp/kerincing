// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "hospital-simple",
  label: "Hospital simple",
  group: "Buildings",
  story: "The cross beats like a heart",
  color: "#26C6A6",
  simple: "hospital",
  line: `<path class="s" d="M8 42 V10 A4 4 0 0 1 12 6 H36 A4 4 0 0 1 40 10 V42"/><path d="M4 42 H44 M20 42 V34 H28 V42"/><g data-part="cross"><path d="M24 13.5 V26.5 M17.5 20 H30.5"/></g>`,
  glyph: `<path class="b" d="M8 42 V10 A4 4 0 0 1 12 6 H36 A4 4 0 0 1 40 10 V42"/><path class="i" d="M4 42 H44"/><g data-part="cross"><path class="ko i" d="M24 13.5 V26.5"/><path class="ko i" d="M17.5 20 H30.5"/></g><path class="ko i" d="M20 42 V34 H28 V42"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 42 V10 A4 4 0 0 1 12 6 H36 A4 4 0 0 1 40 10 V42" fill="#26C6A6" stroke="#26C6A6"/><path d="M4 42 H44" fill="none" stroke="#26C6A6"/><g data-part="cross"><path d="M24 13.5 V26.5" fill="none" stroke="#fff"/><path d="M17.5 20 H30.5" fill="none" stroke="#fff"/></g><path d="M20 42 V34 H28 V42" fill="none" stroke="#fff"/></g></svg>`,
  parts: {cross: null},
  motion: [{verb: "pop", part: "cross", scale: 1.35, beats: 2, gap: 120, sfx: "heartbeat"}],
};
