// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "wine-glass-simple",
  label: "Wine glass simple",
  group: "Restaurant & bar",
  story: "Glass rocks, clinks and glints",
  color: "#C2255C",
  body: "glass",
  size: 0.8,
  simple: "wine-glass",
  line: `<g data-part="glass"><path class="s" d="M13.5 5.5 H34.5 L36 18 A12 12 0 0 1 12 18 Z"/><path d="M24 30 V42.5 M16 42.5 H32 M12.8 17 H35.2"/></g>`,
  glyph: `<g data-part="glass"><path class="b" d="M13.5 5.5 H34.5 L36 18 A12 12 0 0 1 12 18 Z"/><path class="i" d="M24 30 V42.5"/><path class="i" d="M16 42.5 H32"/><path class="ko i" d="M12.8 17 H35.2"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="glass"><path d="M13.5 5.5 H34.5 L36 18 A12 12 0 0 1 12 18 Z" fill="#C2255C" stroke="#C2255C"/><path d="M24 30 V42.5" fill="none" stroke="#C2255C"/><path d="M16 42.5 H32" fill="none" stroke="#C2255C"/><path d="M12.8 17 H35.2" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {glass: null},
  motion: [{verb: "ring", part: "glass", pivot: [24, 43], amp: 6, cycles: 2, tone: "bell", pitch: 2637}],
};
