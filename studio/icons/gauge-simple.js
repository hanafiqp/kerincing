// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "gauge-simple",
  label: "Gauge simple",
  group: "Charts",
  story: "Needle drops to zero, swings back up",
  color: "#FF5F57",
  body: "metal",
  size: 0.6,
  simple: "gauge",
  line: `<path class="liq" d="M8.5 38 A18.5 18.5 0 1 1 39.5 38"/><g data-part="needle"><path class="liq" d="M24 28 L32.5 18.5"/><circle class="pt" cx="24" cy="28" r="3.4"/></g>`,
  glyph: `<path class="i o" d="M8.5 38 A18.5 18.5 0 1 1 39.5 38"/><g data-part="needle"><path class="i o" d="M24 28 L32.5 18.5"/><circle class="pt" cx="24" cy="28" r="3.4"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 38 A18.5 18.5 0 1 1 39.5 38" fill="none" stroke="#FF5F57" stroke-width="4.8"/><g data-part="needle"><path d="M24 28 L32.5 18.5" fill="none" stroke="#FF5F57" stroke-width="4.8"/><circle cx="24" cy="28" r="3.4" fill="#FF5F57"/></g></g></svg>`,
  parts: {needle: null},
  motion: [{verb: "open", part: "needle", hinge: [24, 28], angle: -84, hold: 160, sfx: "level"}],
};
