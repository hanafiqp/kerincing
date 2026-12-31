// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "arrows-cycle-simple",
  label: "Arrows cycle simple",
  group: "Arrows & navigation",
  story: "Two chase each other",
  color: "#16B8C4",
  body: "ui",
  size: 0.2,
  simple: "arrows-cycle",
  line: `<g data-part="all"><g data-part="arrow"><path class="liq" d="M8.6 18.4 A16.4 16.4 0 0 1 39.4 18.4 M32.1 15 L39.4 18.4 L42.8 11.1"/><path class="liq" d="M39.4 29.6 A16.4 16.4 0 0 1 8.6 29.6 M15.9 33 L8.6 29.6 L5.2 36.9"/></g></g>`,
  glyph: `<g data-part="all"><g data-part="arrow"><path class="i o" d="M8.6 18.4 A16.4 16.4 0 0 1 39.4 18.4"/><path class="i o" d="M32.1 15 L39.4 18.4 L42.8 11.1"/><path class="i o" d="M39.4 29.6 A16.4 16.4 0 0 1 8.6 29.6"/><path class="i o" d="M15.9 33 L8.6 29.6 L5.2 36.9"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="all"><g data-part="arrow"><path d="M8.6 18.4 A16.4 16.4 0 0 1 39.4 18.4" fill="none" stroke="#16B8C4" stroke-width="4.8"/><path d="M32.1 15 L39.4 18.4 L42.8 11.1" fill="none" stroke="#16B8C4" stroke-width="4.8"/><path d="M39.4 29.6 A16.4 16.4 0 0 1 8.6 29.6" fill="none" stroke="#16B8C4" stroke-width="4.8"/><path d="M15.9 33 L8.6 29.6 L5.2 36.9" fill="none" stroke="#16B8C4" stroke-width="4.8"/></g></g></g></svg>`,
  parts: {all: null, arrow: "all"},
  motion: [{verb: "spin", part: "all", pivot: [24, 24], turns: 0.5, duration: 800, sfx: "loop"}],
};
