// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "arrows-out-simple",
  label: "Arrows out simple",
  group: "Basic arrows",
  story: "Bursts out to every corner",
  color: "#16C2B0",
  body: "ui",
  size: 0.8,
  simple: "arrows-out",
  line: `<g data-part="a1"><path class="liq" d="M27.6 20.4 L42.47 5.53 M42.47 18.56 L42.47 5.53 L29.44 5.53"/></g><g data-part="a2"><path class="liq" d="M27.6 27.6 L42.47 42.47 M29.44 42.47 L42.47 42.47 L42.47 29.44"/></g><g data-part="a3"><path class="liq" d="M20.4 27.6 L5.53 42.47 M5.53 29.44 L5.53 42.47 L18.56 42.47"/></g><g data-part="a4"><path class="liq" d="M20.4 20.4 L5.53 5.53 M18.56 5.53 L5.53 5.53 L5.53 18.56"/></g>`,
  glyph: `<g data-part="a1"><path class="i o" d="M27.6 20.4 L42.47 5.53"/><path class="i o" d="M42.47 18.56 L42.47 5.53 L29.44 5.53"/></g><g data-part="a2"><path class="i o" d="M27.6 27.6 L42.47 42.47"/><path class="i o" d="M29.44 42.47 L42.47 42.47 L42.47 29.44"/></g><g data-part="a3"><path class="i o" d="M20.4 27.6 L5.53 42.47"/><path class="i o" d="M5.53 29.44 L5.53 42.47 L18.56 42.47"/></g><g data-part="a4"><path class="i o" d="M20.4 20.4 L5.53 5.53"/><path class="i o" d="M18.56 5.53 L5.53 5.53 L5.53 18.56"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="a1"><path d="M27.6 20.4 L42.47 5.53" fill="none" stroke="#16C2B0" stroke-width="4.8"/><path d="M42.47 18.56 L42.47 5.53 L29.44 5.53" fill="none" stroke="#16C2B0" stroke-width="4.8"/></g><g data-part="a2"><path d="M27.6 27.6 L42.47 42.47" fill="none" stroke="#16C2B0" stroke-width="4.8"/><path d="M29.44 42.47 L42.47 42.47 L42.47 29.44" fill="none" stroke="#16C2B0" stroke-width="4.8"/></g><g data-part="a3"><path d="M20.4 27.6 L5.53 42.47" fill="none" stroke="#16C2B0" stroke-width="4.8"/><path d="M5.53 29.44 L5.53 42.47 L18.56 42.47" fill="none" stroke="#16C2B0" stroke-width="4.8"/></g><g data-part="a4"><path d="M20.4 20.4 L5.53 5.53" fill="none" stroke="#16C2B0" stroke-width="4.8"/><path d="M18.56 5.53 L5.53 5.53 L5.53 18.56" fill="none" stroke="#16C2B0" stroke-width="4.8"/></g></g></svg>`,
  parts: {a1: null, a2: null, a3: null, a4: null},
  motion: [{verb: "slide", part: "a1", by: [1.6, -1.6], hold: 120, sfx: "grow"}, {verb: "slide", part: "a2", by: [1.6, 1.6], hold: 120, sfx: "none"}, {verb: "slide", part: "a3", by: [-1.6, 1.6], hold: 120, sfx: "none"}, {verb: "slide", part: "a4", by: [-1.6, -1.6], hold: 120, sfx: "none"}],
};
