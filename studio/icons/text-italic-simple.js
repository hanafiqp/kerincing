// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "text-italic-simple",
  label: "Italic simple",
  group: "Text format",
  story: "The I stands up straight, then leans",
  color: "#E0457B",
  body: "rubber",
  size: 0.8,
  simple: "text-italic",
  line: `<g data-part="letter"><path class="liq" d="M20 8 H35 M13 40 H28 M28 8 L20 40"/></g>`,
  glyph: `<g data-part="letter"><path class="i o" d="M20 8 H35"/><path class="i o" d="M13 40 H28"/><path class="i o" d="M28 8 L20 40"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="letter"><path d="M20 8 H35" fill="none" stroke="#E0457B" stroke-width="4.8"/><path d="M13 40 H28" fill="none" stroke="#E0457B" stroke-width="4.8"/><path d="M28 8 L20 40" fill="none" stroke="#E0457B" stroke-width="4.8"/></g></g></svg>`,
  parts: {letter: null},
  motion: [{verb: "press", part: "letter", hinge: [19.5, 42], angle: -16, hold: 260, sfx: "swipe", sfxAt: 260}],
};
