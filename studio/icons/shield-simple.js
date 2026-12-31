// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "shield-simple",
  label: "Shield simple",
  group: "Security",
  story: "Shield takes a hit, clinks, glints",
  color: "#5865F2",
  simple: "shield",
  line: `<g data-part="shield"><path class="s" d="M24 4.8 L39.5 10.5 V22.5 C39.5 32.5 33 39.8 24 43.2 C15 39.8 8.5 32.5 8.5 22.5 V10.5 Z"/></g>`,
  glyph: `<g data-part="shield"><path class="b" d="M24 4.8 L39.5 10.5 V22.5 C39.5 32.5 33 39.8 24 43.2 C15 39.8 8.5 32.5 8.5 22.5 V10.5 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="shield"><path d="M24 4.8 L39.5 10.5 V22.5 C39.5 32.5 33 39.8 24 43.2 C15 39.8 8.5 32.5 8.5 22.5 V10.5 Z" fill="#5865F2" stroke="#5865F2"/></g></g></svg>`,
  parts: {shield: null},
  motion: [{verb: "press", sfx: "clink", part: "shield", depth: 2.5}],
};
