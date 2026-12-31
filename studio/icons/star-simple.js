// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "star-simple",
  label: "Star simple",
  group: "Interface",
  story: "Star twirls, lights up and sparkles",
  color: "#FFC233",
  simple: "star",
  line: `<g data-part="star"><path class="s" d="M24 5 L29.41 18.06 L43.5 19.17 L32.75 28.34 L36.05 42.08 L24 34.7 L11.95 42.08 L15.25 28.34 L4.5 19.17 L18.59 18.06 Z"/></g>`,
  glyph: `<g data-part="star"><path class="b" d="M24 5 L29.41 18.06 L43.5 19.17 L32.75 28.34 L36.05 42.08 L24 34.7 L11.95 42.08 L15.25 28.34 L4.5 19.17 L18.59 18.06 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="star"><path d="M24 5 L29.41 18.06 L43.5 19.17 L32.75 28.34 L36.05 42.08 L24 34.7 L11.95 42.08 L15.25 28.34 L4.5 19.17 L18.59 18.06 Z" fill="#FFC233" stroke="#FFC233"/></g></g></svg>`,
  parts: {star: null},
  motion: [{verb: "spin", sfx: "sparkle", part: "star", pivot: [24, 25.5], turns: 1, duration: 900, sound: "whoosh"}],
};
