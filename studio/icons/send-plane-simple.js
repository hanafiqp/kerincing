// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "send-plane-simple",
  label: "Send simple",
  group: "Communication",
  story: "Slides out and back",
  color: "#38BDF8",
  accent: "#4F86F7",
  simple: "send-plane",
  line: `<g data-part="plane"><path class="s" d="M42.5 5.5 L28.5 42.5 L20.5 27.5 L5.5 19.5 Z"/><path d="M42.5 5.5 L20.5 27.5"/></g>`,
  glyph: `<g data-part="plane"><path class="b" d="M42.5 5.5 L28.5 42.5 L20.5 27.5 L5.5 19.5 Z"/><path class="ko i" d="M42.5 5.5 L20.5 27.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="plane"><path d="M42.5 5.5 L28.5 42.5 L20.5 27.5 L5.5 19.5 Z" fill="#38BDF8" stroke="#38BDF8"/><path d="M42.5 5.5 L20.5 27.5" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {plane: null},
  motion: [{verb: "slide", part: "plane", by: [3.5, -3.5], hold: 220, material: "whoosh", sfx: "swoosh"}],
};
