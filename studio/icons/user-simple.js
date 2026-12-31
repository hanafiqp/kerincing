// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "user-simple",
  label: "User simple",
  group: "Interface",
  story: "Head tilts side to side: hello!",
  color: "#20C997",
  simple: "user",
  line: `<path class="s" d="M7.5 41.5c1.5-8.5 8-12.5 16.5-12.5s15 4 16.5 12.5"/><g data-part="head"><path class="s" d="M32.5 15 A8.5 8.5 0 0 1 24 23.5 A8.5 8.5 0 0 1 15.5 15 A8.5 8.5 0 0 1 24 6.5 A8.5 8.5 0 0 1 32.5 15 Z"/></g>`,
  glyph: `<path class="b" d="M7.5 41.5c1.5-8.5 8-12.5 16.5-12.5s15 4 16.5 12.5 Z"/><g data-part="head"><path class="b" d="M32.5 15 A8.5 8.5 0 0 1 24 23.5 A8.5 8.5 0 0 1 15.5 15 A8.5 8.5 0 0 1 24 6.5 A8.5 8.5 0 0 1 32.5 15 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7.5 41.5c1.5-8.5 8-12.5 16.5-12.5s15 4 16.5 12.5 Z" fill="#20C997" stroke="#20C997"/><g data-part="head"><path d="M32.5 15 A8.5 8.5 0 0 1 24 23.5 A8.5 8.5 0 0 1 15.5 15 A8.5 8.5 0 0 1 24 6.5 A8.5 8.5 0 0 1 32.5 15 Z" fill="#20C997" stroke="#20C997"/></g></g></svg>`,
  parts: {head: null},
  motion: [{verb: "ring", part: "head", pivot: [24, 25], style: "swing", amp: 13, cycles: 2, tone: "none", sfx: "greet"}],
};
