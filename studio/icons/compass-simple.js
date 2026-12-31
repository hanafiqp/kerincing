// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "compass-simple",
  label: "Compass simple",
  group: "Travel",
  story: "Needle spins round, settles north",
  color: "#E2A21B",
  simple: "compass",
  line: `<path class="s" d="M42.5 24 A18.5 18.5 0 0 1 24 42.5 A18.5 18.5 0 0 1 5.5 24 A18.5 18.5 0 0 1 24 5.5 A18.5 18.5 0 0 1 42.5 24 Z"/><g data-part="needle"><path class="s lt" d="M32 16 L27.3 27.3 L16 32 L20.7 20.7 Z"/></g>`,
  glyph: `<path class="b" d="M42.5 24 A18.5 18.5 0 0 1 24 42.5 A18.5 18.5 0 0 1 5.5 24 A18.5 18.5 0 0 1 24 5.5 A18.5 18.5 0 0 1 42.5 24 Z"/><g data-part="needle"><path class="ko i" d="M32 16 L27.3 27.3 L16 32 L20.7 20.7 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M42.5 24 A18.5 18.5 0 0 1 24 42.5 A18.5 18.5 0 0 1 5.5 24 A18.5 18.5 0 0 1 24 5.5 A18.5 18.5 0 0 1 42.5 24 Z" fill="#E2A21B" stroke="#E2A21B"/><g data-part="needle"><path d="M32 16 L27.3 27.3 L16 32 L20.7 20.7 Z" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {needle: null},
  motion: [{verb: "spin", part: "needle", pivot: [24, 24], turns: 1, duration: 1100, sound: "whirr"}],
};
