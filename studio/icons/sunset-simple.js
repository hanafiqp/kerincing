// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "sunset-simple",
  label: "Sunset simple",
  group: "Weather",
  story: "Sun sinks into the sea",
  color: "#FF6B5E",
  body: "water",
  size: 1.6,
  simple: "sunset",
  line: `<g data-part="sun"><path class="liq" d="M15 34 A9 9 0 0 1 33 34 M9.5 19.5 L11.5 21.5 M38.5 19.5 L36.5 21.5 M4.5 34 H7.5 M40.5 34 H43.5"/></g><path class="liq" d="M24 4.5 V16.5 M18 10.5 L24 16.5 L30 10.5"/><g data-part="sea"><path class="liq" d="M9 42.5 H39"/></g>`,
  glyph: `<g data-part="sun"><path class="i o" d="M15 34 A9 9 0 0 1 33 34"/><path class="i o" d="M9.5 19.5 L11.5 21.5"/><path class="i o" d="M38.5 19.5 L36.5 21.5"/><path class="i o" d="M4.5 34 H7.5"/><path class="i o" d="M40.5 34 H43.5"/></g><path class="i o" d="M24 4.5 V16.5"/><path class="i o" d="M18 10.5 L24 16.5 L30 10.5"/><g data-part="sea"><path class="i o" d="M9 42.5 H39"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="sun"><path d="M15 34 A9 9 0 0 1 33 34" fill="none" stroke="#FF6B5E" stroke-width="4.8"/><path d="M9.5 19.5 L11.5 21.5" fill="none" stroke="#FF6B5E" stroke-width="4.8"/><path d="M38.5 19.5 L36.5 21.5" fill="none" stroke="#FF6B5E" stroke-width="4.8"/><path d="M4.5 34 H7.5" fill="none" stroke="#FF6B5E" stroke-width="4.8"/><path d="M40.5 34 H43.5" fill="none" stroke="#FF6B5E" stroke-width="4.8"/></g><path d="M24 4.5 V16.5" fill="none" stroke="#FF6B5E" stroke-width="4.8"/><path d="M18 10.5 L24 16.5 L30 10.5" fill="none" stroke="#FF6B5E" stroke-width="4.8"/><g data-part="sea"><path d="M9 42.5 H39" fill="none" stroke="#FF6B5E" stroke-width="4.8"/></g></g></svg>`,
  parts: {sun: null, sea: null},
  motion: [{verb: "slide", part: "sun", by: [0, 3], hold: 300, sfx: "water"}],
};
