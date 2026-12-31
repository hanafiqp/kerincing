// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "arrow-exit-simple",
  label: "Arrow exit simple",
  group: "Arrows & navigation",
  story: "Steps outside",
  color: "#FF5263",
  body: "ui",
  size: 0.2,
  simple: "arrow-exit",
  line: `<g data-part="door"><path class="liq" d="M20 6.4 L10.4 6.4 Q6.4 6.4 6.4 10.4 L6.4 37.6 Q6.4 41.6 10.4 41.6 L20 41.6"/></g><g data-part="arrow"><path class="liq" d="M17.5 24 L37.5 24"/><path class="liq" d="M37.5 24 L44.24 24.13 M31.43 16.59 L44.24 24.13 L31.55 31.52"/></g>`,
  glyph: `<g data-part="door"><path class="i o" d="M20 6.4 L10.4 6.4 Q6.4 6.4 6.4 10.4 L6.4 37.6 Q6.4 41.6 10.4 41.6 L20 41.6"/></g><g data-part="arrow"><path class="i o" d="M17.5 24 L37.5 24"/><path class="i o" d="M37.5 24 L44.24 24.13"/><path class="i o" d="M31.43 16.59 L44.24 24.13 L31.55 31.52"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="door"><path d="M20 6.4 L10.4 6.4 Q6.4 6.4 6.4 10.4 L6.4 37.6 Q6.4 41.6 10.4 41.6 L20 41.6" fill="none" stroke="#FF5263" stroke-width="4.8"/></g><g data-part="arrow"><path d="M17.5 24 L37.5 24" fill="none" stroke="#FF5263" stroke-width="4.8"/><path d="M37.5 24 L44.24 24.13" fill="none" stroke="#FF5263" stroke-width="4.8"/><path d="M31.43 16.59 L44.24 24.13 L31.55 31.52" fill="none" stroke="#FF5263" stroke-width="4.8"/></g></g></svg>`,
  parts: {door: null, arrow: null},
  motion: [{verb: "slide", part: "arrow", by: [4, 0], hold: 50, material: "drawer", sfx: "glide"}],
};
