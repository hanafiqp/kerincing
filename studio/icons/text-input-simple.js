// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "text-input-simple",
  label: "Text input simple",
  group: "Form controls",
  story: "Text types itself behind the cursor",
  color: "#1FB6E8",
  body: "ui",
  size: 0.8,
  simple: "text-input",
  line: `<path class="liq" d="M20 11.5 H9.5 A5 5 0 0 0 4.5 16.5 V31.5 A5 5 0 0 0 9.5 36.5 H20 M36 11.5 H38.5 A5 5 0 0 1 43.5 16.5 V31.5 A5 5 0 0 1 38.5 36.5 H36"/><g data-part="beam"><path class="liq" d="M24 6 H32 M28 6 V42 M24 42 H32"/></g>`,
  glyph: `<path class="i o" d="M20 11.5 H9.5 A5 5 0 0 0 4.5 16.5 V31.5 A5 5 0 0 0 9.5 36.5 H20"/><path class="i o" d="M36 11.5 H38.5 A5 5 0 0 1 43.5 16.5 V31.5 A5 5 0 0 1 38.5 36.5 H36"/><g data-part="beam"><path class="i o" d="M24 6 H32"/><path class="i o" d="M28 6 V42"/><path class="i o" d="M24 42 H32"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 11.5 H9.5 A5 5 0 0 0 4.5 16.5 V31.5 A5 5 0 0 0 9.5 36.5 H20" fill="none" stroke="#1FB6E8" stroke-width="4.8"/><path d="M36 11.5 H38.5 A5 5 0 0 1 43.5 16.5 V31.5 A5 5 0 0 1 38.5 36.5 H36" fill="none" stroke="#1FB6E8" stroke-width="4.8"/><g data-part="beam"><path d="M24 6 H32" fill="none" stroke="#1FB6E8" stroke-width="4.8"/><path d="M28 6 V42" fill="none" stroke="#1FB6E8" stroke-width="4.8"/><path d="M24 42 H32" fill="none" stroke="#1FB6E8" stroke-width="4.8"/></g></g></svg>`,
  parts: {beam: null},
  motion: [{verb: "open", part: "beam", hinge: [24, 24], angle: 0, lift: [-16.5, 0], hold: 220, sfx: "typing"}, {verb: "light", glow: "beam", blink: 2, hold: 60, delay: 900, tone: "none"}],
};
