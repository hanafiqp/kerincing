// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "data-warehouse-simple",
  label: "Data warehouse simple",
  group: "AI & data",
  story: "Everything on its shelf",
  color: "#FF8A3D",
  accent: "#5B6BD6",
  body: "wood",
  size: 5,
  simple: "data-warehouse",
  line: `<g data-part="roof"><path class="s" d="M5 43 V18 L24 5.5 L43 18 V43"/></g><g data-part="shelves"><path d="M14.5 26 H33.5 M14.5 34.5 H33.5 M14.5 43 H33.5"/></g>`,
  glyph: `<g data-part="roof"><path class="b" d="M5 43 V18 L24 5.5 L43 18 V43 Z"/></g><g data-part="shelves"><path class="i" d="M14.5 43 H33.5"/><path class="ko i" d="M14.5 26 H33.5"/><path class="ko i" d="M14.5 34.5 H33.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="roof"><path d="M5 43 V18 L24 5.5 L43 18 V43 Z" fill="#FF8A3D" stroke="#FF8A3D"/></g><g data-part="shelves"><path d="M14.5 43 H33.5" fill="none" stroke="#FF8A3D"/><path d="M14.5 26 H33.5" fill="none" stroke="#fff"/><path d="M14.5 34.5 H33.5" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {roof: null, shelves: null},
  motion: [{verb: "press", part: "shelves", depth: 1.8, sfx: "chop"}],
};
