// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "monitor-simple",
  label: "Monitor simple",
  group: "Office & tech",
  story: "Pops",
  color: "#8B5CF6",
  simple: "monitor",
  line: `<g data-part="screenOn"><path class="s" d="M9.5 6.5 H38.5 A5 5 0 0 1 43.5 11.5 V28.5 A5 5 0 0 1 38.5 33.5 H9.5 A5 5 0 0 1 4.5 28.5 V11.5 A5 5 0 0 1 9.5 6.5 Z"/><path d="M24 33.5 V41.5 M15.5 41.5 H32.5"/></g>`,
  glyph: `<g data-part="screenOn"><path class="b" d="M9.5 6.5 H38.5 A5 5 0 0 1 43.5 11.5 V28.5 A5 5 0 0 1 38.5 33.5 H9.5 A5 5 0 0 1 4.5 28.5 V11.5 A5 5 0 0 1 9.5 6.5 Z"/><path class="i" d="M24 33.5 V41.5"/><path class="i" d="M15.5 41.5 H32.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="screenOn"><path d="M9.5 6.5 H38.5 A5 5 0 0 1 43.5 11.5 V28.5 A5 5 0 0 1 38.5 33.5 H9.5 A5 5 0 0 1 4.5 28.5 V11.5 A5 5 0 0 1 9.5 6.5 Z" fill="#8B5CF6" stroke="#8B5CF6"/><path d="M24 33.5 V41.5" fill="none" stroke="#8B5CF6"/><path d="M15.5 41.5 H32.5" fill="none" stroke="#8B5CF6"/></g></g></svg>`,
  parts: {screenOn: null},
  motion: [{verb: "pop", part: "screenOn", scale: 1.06, origin: "50% 100%", sfx: "boot", tone: "none"}],
};
