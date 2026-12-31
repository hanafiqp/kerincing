// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bus-simple",
  label: "Bus simple",
  group: "Transport",
  story: "Swings",
  color: "#8B5CF6",
  simple: "bus",
  line: `<g data-part="bus"><path class="s" d="M14 7 H34 A7 7 0 0 1 41 14 V30 A7 7 0 0 1 34 37 H14 A7 7 0 0 1 7 30 V14 A7 7 0 0 1 14 7 Z"/><circle class="pt" cx="15" cy="30.3" r="2.4"/><circle class="pt" cx="33" cy="30.3" r="2.4"/><path d="M7 23.5h34"/></g><path d="M14 38v4 M34 38v4"/>`,
  glyph: `<g data-part="bus"><path class="b" d="M14 7 H34 A7 7 0 0 1 41 14 V30 A7 7 0 0 1 34 37 H14 A7 7 0 0 1 7 30 V14 A7 7 0 0 1 14 7 Z"/><circle class="ko pt" cx="15" cy="30.3" r="2.4"/><circle class="ko pt" cx="33" cy="30.3" r="2.4"/><path class="ko i" d="M7 23.5h34"/></g><path class="i" d="M14 38v4"/><path class="i" d="M34 38v4"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="bus"><path d="M14 7 H34 A7 7 0 0 1 41 14 V30 A7 7 0 0 1 34 37 H14 A7 7 0 0 1 7 30 V14 A7 7 0 0 1 14 7 Z" fill="#8B5CF6" stroke="#8B5CF6"/><circle cx="15" cy="30.3" r="2.4" fill="#fff"/><circle cx="33" cy="30.3" r="2.4" fill="#fff"/><path d="M7 23.5h34" fill="none" stroke="#fff"/></g><path d="M14 38v4" fill="none" stroke="#8B5CF6"/><path d="M34 38v4" fill="none" stroke="#8B5CF6"/></g></svg>`,
  parts: {bus: null},
  motion: [{verb: "ring", part: "bus", pivot: [24, 38], amp: 4, cycles: 2, tone: "none", sfx: "engine"}],
};
