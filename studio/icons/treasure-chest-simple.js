// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "treasure-chest-simple",
  label: "Treasure chest simple",
  group: "Beach & sea",
  story: "Gold glints inside",
  color: "#B5743A",
  accent: "#FFBE2E",
  body: "wood",
  size: 3,
  simple: "treasure-chest",
  line: `<g data-part="box"><path class="s" d="M5 21 H43 V41.5 H5 Z"/></g><g data-part="lid"><path class="s" d="M5 21 V16.5 A10 10 0 0 1 15 6.5 H33 A10 10 0 0 1 43 16.5 V21 Z"/></g><g data-part="gold"><path d="M24 21 V30"/></g>`,
  glyph: `<g data-part="box"><path class="b" d="M5 21 H43 V41.5 H5 Z"/></g><g data-part="lid"><path class="gap b" d="M5 21 V16.5 A10 10 0 0 1 15 6.5 H33 A10 10 0 0 1 43 16.5 V21 Z"/><path class="b" d="M5 21 V16.5 A10 10 0 0 1 15 6.5 H33 A10 10 0 0 1 43 16.5 V21 Z"/></g><g data-part="gold"><path class="ko i" d="M24 21 V30"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="box"><path d="M5 21 H43 V41.5 H5 Z" fill="#B5743A" stroke="#B5743A"/></g><g data-part="lid"><path d="M5 21 V16.5 A10 10 0 0 1 15 6.5 H33 A10 10 0 0 1 43 16.5 V21 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M5 21 V16.5 A10 10 0 0 1 15 6.5 H33 A10 10 0 0 1 43 16.5 V21 Z" fill="#B5743A" stroke="#B5743A"/></g><g data-part="gold"><path d="M24 21 V30" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {box: null, lid: null, gold: null},
  motion: [{verb: "slide", part: "lid", by: [0, -2.4], hold: 200, sfx: "coin"}, {verb: "pop", part: "gold", scale: 1.12, sfx: "none", delay: 90}],
};
