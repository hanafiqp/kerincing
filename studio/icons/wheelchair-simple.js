// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "wheelchair-simple",
  label: "Wheelchair simple",
  group: "Health",
  story: "Slides out and back",
  color: "#10B981",
  simple: "wheelchair",
  line: `<g data-part="chair"><circle class="pt" cx="20" cy="7" r="4"/><path class="liq" d="M20 16.5 V28 H32 L36.5 40 H41 M20 21 H30"/><g data-part="wheel"><path class="liq" d="M13 22 A11.5 11.5 0 1 0 29.5 36"/></g></g>`,
  glyph: `<g data-part="chair"><path class="i o" d="M20 16.5 V28 H32 L36.5 40 H41"/><path class="i o" d="M20 21 H30"/><g data-part="wheel"><path class="i o" d="M13 22 A11.5 11.5 0 1 0 29.5 36"/></g><circle class="pt" cx="20" cy="7" r="4"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="chair"><path d="M20 16.5 V28 H32 L36.5 40 H41" fill="none" stroke="#10B981" stroke-width="4.8"/><path d="M20 21 H30" fill="none" stroke="#10B981" stroke-width="4.8"/><g data-part="wheel"><path d="M13 22 A11.5 11.5 0 1 0 29.5 36" fill="none" stroke="#10B981" stroke-width="4.8"/></g><circle cx="20" cy="7" r="4" fill="#10B981"/></g></g></svg>`,
  parts: {chair: null, wheel: "chair"},
  motion: [{verb: "slide", sfx: "skate", part: "chair", by: [2.5, 0], hold: 420, material: "none"}],
};
