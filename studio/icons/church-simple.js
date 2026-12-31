// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "church-simple",
  label: "Church simple",
  group: "Buildings",
  story: "Swings",
  color: "#8B5CF6",
  accent: "#FFBE2E",
  body: "stone",
  size: 5,
  simple: "church",
  line: `<path class="s" d="M10 42 V27 L24 16 L38 27 V42"/><g data-part="cross"><path d="M24 4 V16 M19 8.8 H29"/></g><path d="M5 42 H43 M19.5 42 V35.5 A4.5 4.5 0 0 1 28.5 35.5 V42"/>`,
  glyph: `<path class="b" d="M10 42 V27 L24 16 L38 27 V42"/><g data-part="cross"><path class="i" d="M24 4 V16"/><path class="i" d="M19 8.8 H29"/></g><path class="i" d="M5 42 H43"/><path class="ko i" d="M19.5 42 V35.5 A4.5 4.5 0 0 1 28.5 35.5 V42"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10 42 V27 L24 16 L38 27 V42" fill="#8B5CF6" stroke="#8B5CF6"/><g data-part="cross"><path d="M24 4 V16" fill="none" stroke="#8B5CF6"/><path d="M19 8.8 H29" fill="none" stroke="#8B5CF6"/></g><path d="M5 42 H43" fill="none" stroke="#8B5CF6"/><path d="M19.5 42 V35.5 A4.5 4.5 0 0 1 28.5 35.5 V42" fill="none" stroke="#fff"/></g></svg>`,
  parts: {cross: null},
  motion: [{verb: "ring", part: "cross", pivot: [24, 16], amp: 6, cycles: 2, tone: "none", sfx: "tram-bell"}],
};
