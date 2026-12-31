// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "rotate-left-simple",
  label: "Rotate left simple",
  group: "Basic arrows",
  story: "Winds back a full turn",
  color: "#8B5CF6",
  body: "ui",
  size: 0.8,
  simple: "rotate-left",
  line: `<g data-part="arrow"><path class="liq" d="M34.6 14.4 A15 15 0 1 1 9.4 21.8 L13.4 12.2 M3.6 17.6 L13.4 12.2 L16.4 23"/></g>`,
  glyph: `<g data-part="arrow"><path class="i o" d="M34.6 14.4 A15 15 0 1 1 9.4 21.8 L13.4 12.2"/><path class="i o" d="M3.6 17.6 L13.4 12.2 L16.4 23"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="arrow"><path d="M34.6 14.4 A15 15 0 1 1 9.4 21.8 L13.4 12.2" fill="none" stroke="#8B5CF6" stroke-width="4.8"/><path d="M3.6 17.6 L13.4 12.2 L16.4 23" fill="none" stroke="#8B5CF6" stroke-width="4.8"/></g></g></svg>`,
  parts: {arrow: null},
  motion: [{verb: "spin", part: "arrow", pivot: [24, 25], turns: 1, dir: -1, duration: 820, sound: "whoosh", sfx: "loop"}],
};
