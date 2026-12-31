// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bunk-bed-simple",
  label: "Bunk bed simple",
  group: "Hotel room",
  story: "Top bunk blanket turns down",
  color: "#7C5CFF",
  simple: "bunk-bed",
  line: `<path class="liq" d="M5 5 V43 M43 5 V43 M5 20 H43 M5 37 H43 M12.8 29 H20"/><g data-part="flap"><path class="liq" d="M12.8 12 H20"/></g>`,
  glyph: `<path class="i o" d="M5 5 V43"/><path class="i o" d="M43 5 V43"/><path class="i o" d="M5 20 H43"/><path class="i o" d="M5 37 H43"/><path class="i o" d="M12.8 29 H20"/><g data-part="flap"><path class="i o" d="M12.8 12 H20"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 5 V43" fill="none" stroke="#7C5CFF" stroke-width="4.8"/><path d="M43 5 V43" fill="none" stroke="#7C5CFF" stroke-width="4.8"/><path d="M5 20 H43" fill="none" stroke="#7C5CFF" stroke-width="4.8"/><path d="M5 37 H43" fill="none" stroke="#7C5CFF" stroke-width="4.8"/><path d="M12.8 29 H20" fill="none" stroke="#7C5CFF" stroke-width="4.8"/><g data-part="flap"><path d="M12.8 12 H20" fill="none" stroke="#7C5CFF" stroke-width="4.8"/></g></g></svg>`,
  parts: {flap: null},
  motion: [{verb: "open", part: "flap", hinge: [28, 16], mode: "fold", axis: "x", fold: -0.9, hold: 480, material: "soft", sfx: "rustle"}],
};
