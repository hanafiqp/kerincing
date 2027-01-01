// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "pill-pack-simple",
  label: "Pill pack simple",
  group: "Medicine",
  story: "Pops one out",
  color: "#16B8C4",
  body: "metal",
  size: 0.1,
  simple: "pill-pack",
  line: `<g data-part="all"><g data-part="pack"><path class="s" d="M12 4.5 H36 A5 5 0 0 1 41 9.5 V38.5 A5 5 0 0 1 36 43.5 H12 A5 5 0 0 1 7 38.5 V9.5 A5 5 0 0 1 12 4.5 Z"/><path d="M15.5 14 H19 M29 14 H32.5 M15.5 24 H19 M29 24 H32.5 M15.5 34 H19 M29 34 H32.5"/></g></g>`,
  glyph: `<g data-part="all"><g data-part="pack"><path class="b" d="M12 4.5 H36 A5 5 0 0 1 41 9.5 V38.5 A5 5 0 0 1 36 43.5 H12 A5 5 0 0 1 7 38.5 V9.5 A5 5 0 0 1 12 4.5 Z"/><path class="ko i" d="M15.5 14 H19"/><path class="ko i" d="M29 14 H32.5"/><path class="ko i" d="M15.5 24 H19"/><path class="ko i" d="M29 24 H32.5"/><path class="ko i" d="M15.5 34 H19"/><path class="ko i" d="M29 34 H32.5"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="all"><g data-part="pack"><path d="M12 4.5 H36 A5 5 0 0 1 41 9.5 V38.5 A5 5 0 0 1 36 43.5 H12 A5 5 0 0 1 7 38.5 V9.5 A5 5 0 0 1 12 4.5 Z" fill="#16B8C4" stroke="#16B8C4"/><path d="M15.5 14 H19" fill="none" stroke="#fff"/><path d="M29 14 H32.5" fill="none" stroke="#fff"/><path d="M15.5 24 H19" fill="none" stroke="#fff"/><path d="M29 24 H32.5" fill="none" stroke="#fff"/><path d="M15.5 34 H19" fill="none" stroke="#fff"/><path d="M29 34 H32.5" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {all: null, pack: "all"},
  motion: [{verb: "press", part: "all", depth: 2.4, sfx: "pop"}],
};
