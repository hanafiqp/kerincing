// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "shuffle-simple",
  label: "Shuffle simple",
  group: "Media controls",
  story: "Crossed arrows dash ahead like shuffled cards",
  color: "#FF8A3D",
  simple: "shuffle",
  line: `<g data-part="down"><path class="liq" d="M5.5 14 H12.5 Q14.3 14 15.4 15.5 L27.4 32.5 Q28.5 34 30.3 34 H41 M35.8 28.8 L41 34 L35.8 39.2"/></g><g data-part="up"><path class="liq" d="M5.5 34 H12.5 Q14.3 34 15.4 32.5 L27.4 15.5 Q28.5 14 30.3 14 H41 M35.8 8.8 L41 14 L35.8 19.2"/></g>`,
  glyph: `<g data-part="down"><path class="i o" d="M5.5 14 H12.5 Q14.3 14 15.4 15.5 L27.4 32.5 Q28.5 34 30.3 34 H41"/><path class="i o" d="M35.8 28.8 L41 34 L35.8 39.2"/></g><g data-part="up"><path class="i o" d="M5.5 34 H12.5 Q14.3 34 15.4 32.5 L27.4 15.5 Q28.5 14 30.3 14 H41"/><path class="i o" d="M35.8 8.8 L41 14 L35.8 19.2"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="down"><path d="M5.5 14 H12.5 Q14.3 14 15.4 15.5 L27.4 32.5 Q28.5 34 30.3 34 H41" fill="none" stroke="#FF8A3D" stroke-width="4.8"/><path d="M35.8 28.8 L41 34 L35.8 39.2" fill="none" stroke="#FF8A3D" stroke-width="4.8"/></g><g data-part="up"><path d="M5.5 34 H12.5 Q14.3 34 15.4 32.5 L27.4 15.5 Q28.5 14 30.3 14 H41" fill="none" stroke="#FF8A3D" stroke-width="4.8"/><path d="M35.8 8.8 L41 14 L35.8 19.2" fill="none" stroke="#FF8A3D" stroke-width="4.8"/></g></g></svg>`,
  parts: {down: null, up: null},
  motion: [{verb: "slide", part: "down", by: [3, 0], hold: 160, sfx: "rustle"}, {verb: "slide", part: "up", by: [3, 0], hold: 160, delay: 120, material: "none"}],
};
