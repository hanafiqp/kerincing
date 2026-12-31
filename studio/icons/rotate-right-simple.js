// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "rotate-right-simple",
  label: "Rotate right simple",
  group: "Basic arrows",
  story: "Winds on a full turn",
  color: "#16C2B0",
  body: "ui",
  size: 0.8,
  simple: "rotate-right",
  line: `<g data-part="arrow"><path class="liq" d="M13.4 14.4 A15 15 0 1 0 38.6 21.8 L34.6 12.2 M44.4 17.6 L34.6 12.2 L31.6 23"/></g>`,
  glyph: `<g data-part="arrow"><path class="i o" d="M13.4 14.4 A15 15 0 1 0 38.6 21.8 L34.6 12.2"/><path class="i o" d="M44.4 17.6 L34.6 12.2 L31.6 23"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="arrow"><path d="M13.4 14.4 A15 15 0 1 0 38.6 21.8 L34.6 12.2" fill="none" stroke="#16C2B0" stroke-width="4.8"/><path d="M44.4 17.6 L34.6 12.2 L31.6 23" fill="none" stroke="#16C2B0" stroke-width="4.8"/></g></g></svg>`,
  parts: {arrow: null},
  motion: [{verb: "spin", part: "arrow", pivot: [24, 25], turns: 1, duration: 820, sound: "whirr", sfx: "loop"}],
};
