// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "baby-bottle-simple",
  label: "Baby bottle simple",
  group: "Drinks",
  story: "Bubbles rise",
  color: "#FF5C93",
  accent: "#FF8A3D",
  body: "plastic",
  size: 0.3,
  simple: "baby-bottle",
  line: `<g data-part="all"><g data-part="bottle"><path class="s" d="M14 15 V38.5 A5 5 0 0 0 19 43.5 H29 A5 5 0 0 0 34 38.5 V15"/><path d="M11 15 H37 M34 24 H27 M34 32.5 H27"/></g><g data-part="teat"><path class="s" d="M17.5 15 C17.5 11 20.5 11.5 20.5 8 A3.5 3.5 0 0 1 27.5 8 C27.5 11.5 30.5 11 30.5 15"/></g></g>`,
  glyph: `<g data-part="all"><g data-part="bottle"><path class="b" d="M14 15 V38.5 A5 5 0 0 0 19 43.5 H29 A5 5 0 0 0 34 38.5 V15"/><path class="i" d="M11 15 H37"/><path class="ko i" d="M34 24 H27"/><path class="ko i" d="M34 32.5 H27"/></g><g data-part="teat"><path class="b" d="M17.5 15 C17.5 11 20.5 11.5 20.5 8 A3.5 3.5 0 0 1 27.5 8 C27.5 11.5 30.5 11 30.5 15"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="all"><g data-part="bottle"><path d="M14 15 V38.5 A5 5 0 0 0 19 43.5 H29 A5 5 0 0 0 34 38.5 V15" fill="#FF5C93" stroke="#FF5C93"/><path d="M11 15 H37" fill="none" stroke="#FF5C93"/><path d="M34 24 H27" fill="none" stroke="#fff"/><path d="M34 32.5 H27" fill="none" stroke="#fff"/></g><g data-part="teat"><path d="M17.5 15 C17.5 11 20.5 11.5 20.5 8 A3.5 3.5 0 0 1 27.5 8 C27.5 11.5 30.5 11 30.5 15" fill="#FF5C93" stroke="#FF5C93"/></g></g></g></svg>`,
  parts: {all: null, bottle: "all", teat: "all"},
  motion: [{verb: "ring", part: "all", pivot: [24, 24], style: "rattle", amp: 8, cycles: 3, tone: "none", sfx: "bubble"}],
};
