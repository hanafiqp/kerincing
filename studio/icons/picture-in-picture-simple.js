// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "picture-in-picture-simple",
  label: "Picture in picture simple",
  group: "Layout",
  story: "Small window pops out",
  color: "#4B5BD6",
  accent: "#FFB52E",
  body: "ui",
  size: 0.9,
  simple: "picture-in-picture",
  line: `<g data-part="small"><path class="s" d="M27.4 24 H41 A4 4 0 0 1 45 28 V38 A4 4 0 0 1 41 42 H27.4 A4 4 0 0 1 23.4 38 V28 A4 4 0 0 1 27.4 24 Z"/></g><g data-part="big"><path d="M18.7 35.5 L9.31 35.5 L7.5 33.69 L7.5 11.31 L9.31 9.5 L38.69 9.5 L40.5 11.31 L40.5 19.7"/></g>`,
  glyph: `<g data-part="small"><path class="b" d="M27.4 24 H41 A4 4 0 0 1 45 28 V38 A4 4 0 0 1 41 42 H27.4 A4 4 0 0 1 23.4 38 V28 A4 4 0 0 1 27.4 24 Z"/></g><g data-part="big"><path class="i" d="M18.7 35.5 L9.31 35.5 L7.5 33.69 L7.5 11.31 L9.31 9.5 L38.69 9.5 L40.5 11.31 L40.5 19.7"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="small"><path d="M27.4 24 H41 A4 4 0 0 1 45 28 V38 A4 4 0 0 1 41 42 H27.4 A4 4 0 0 1 23.4 38 V28 A4 4 0 0 1 27.4 24 Z" fill="#4B5BD6" stroke="#4B5BD6"/></g><g data-part="big"><path d="M18.7 35.5 L9.31 35.5 L7.5 33.69 L7.5 11.31 L9.31 9.5 L38.69 9.5 L40.5 11.31 L40.5 19.7" fill="none" stroke="#4B5BD6"/></g></g></svg>`,
  parts: {small: null, big: null},
  motion: [{verb: "slide", part: "small", by: [-3, -3], hold: 160, sfx: "pop"}],
};
