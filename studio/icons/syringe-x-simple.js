// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "syringe-x-simple",
  label: "Syringe x simple",
  group: "Health actions",
  story: "Plunger pushes, x shakes no",
  color: "#2EC4B6",
  body: "glass",
  size: 0.2,
  simple: "syringe-x",
  line: `<g data-part="base"><path class="liq" d="M6.07 36.33 L12.29 30.11 M21.62 12.06 L7.93 25.76 L16.64 34.47 L30.34 20.78 M19.44 9.89 L32.51 22.96"/><path class="liq" d="M25.98 16.42 L33.44 8.96 M29.71 5.23 L37.17 12.69 M15.09 18.6 L23.8 27.31"/></g><g data-part="mark"><path class="liq" d="M31.5 31.5 L42 42 M42 31.5 L31.5 42"/></g>`,
  glyph: `<g data-part="base"><path class="i o" d="M6.07 36.33 L12.29 30.11"/><path class="i o" d="M21.62 12.06 L7.93 25.76 L16.64 34.47 L30.34 20.78"/><path class="i o" d="M19.44 9.89 L32.51 22.96"/><path class="i o" d="M25.98 16.42 L33.44 8.96"/><path class="i o" d="M29.71 5.23 L37.17 12.69"/><path class="i o" d="M15.09 18.6 L23.8 27.31"/></g><g data-part="mark"><path class="i o" d="M31.5 31.5 L42 42"/><path class="i o" d="M42 31.5 L31.5 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M6.07 36.33 L12.29 30.11" fill="none" stroke="#2EC4B6" stroke-width="4.8"/><path d="M21.62 12.06 L7.93 25.76 L16.64 34.47 L30.34 20.78" fill="none" stroke="#2EC4B6" stroke-width="4.8"/><path d="M19.44 9.89 L32.51 22.96" fill="none" stroke="#2EC4B6" stroke-width="4.8"/><path d="M25.98 16.42 L33.44 8.96" fill="none" stroke="#2EC4B6" stroke-width="4.8"/><path d="M29.71 5.23 L37.17 12.69" fill="none" stroke="#2EC4B6" stroke-width="4.8"/><path d="M15.09 18.6 L23.8 27.31" fill="none" stroke="#2EC4B6" stroke-width="4.8"/></g><g data-part="mark"><path d="M31.5 31.5 L42 42" fill="none" stroke="#2EC4B6" stroke-width="4.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#2EC4B6" stroke-width="4.8"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [-1.6, 1.6], hold: 50, sfx: "squish", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150}],
};
