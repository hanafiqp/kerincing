// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "price-tag-simple",
  label: "Price tag simple",
  group: "Payments",
  story: "Tag swings on its string",
  color: "#FFB020",
  simple: "price-tag",
  line: `<g data-part="tag"><path class="s" d="M6 10 A4 4 0 0 1 10 6 H23 A5 5 0 0 1 26.5 7.5 L41 22 A5 5 0 0 1 41 29 L29 41 A5 5 0 0 1 22 41 L7.5 26.5 A5 5 0 0 1 6 23 Z"/><circle class="pt" cx="16" cy="16" r="2.6"/></g>`,
  glyph: `<g data-part="tag"><path class="b" d="M6 10 A4 4 0 0 1 10 6 H23 A5 5 0 0 1 26.5 7.5 L41 22 A5 5 0 0 1 41 29 L29 41 A5 5 0 0 1 22 41 L7.5 26.5 A5 5 0 0 1 6 23 Z"/><circle class="ko pt" cx="16" cy="16" r="2.6"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="tag"><path d="M6 10 A4 4 0 0 1 10 6 H23 A5 5 0 0 1 26.5 7.5 L41 22 A5 5 0 0 1 41 29 L29 41 A5 5 0 0 1 22 41 L7.5 26.5 A5 5 0 0 1 6 23 Z" fill="#FFB020" stroke="#FFB020"/><circle cx="16" cy="16" r="2.6" fill="#fff"/></g></g></svg>`,
  parts: {tag: null},
  motion: [{verb: "ring", part: "tag", pivot: [16, 16], style: "swing", amp: 12, cycles: 3, tone: "none", sfx: "rustle"}],
};
