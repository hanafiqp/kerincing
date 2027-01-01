// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "menu-card-simple",
  label: "Menu card simple",
  group: "Restaurant & bar",
  story: "Cover swings open to the dishes",
  color: "#2FB383",
  simple: "menu-card",
  line: `<g data-part="cover"><path class="s" d="M13 4.5 H35 A5 5 0 0 1 40 9.5 V38.5 A5 5 0 0 1 35 43.5 H13 A5 5 0 0 1 8 38.5 V9.5 A5 5 0 0 1 13 4.5 Z"/><path d="M15.5 13 V17 A4 4 0 0 0 23.5 17 V13 M19.5 21 V35 M31.5 35 V13 C28 15.5 27.5 20 28 25 H31.5"/></g>`,
  glyph: `<g data-part="cover"><path class="b" d="M13 4.5 H35 A5 5 0 0 1 40 9.5 V38.5 A5 5 0 0 1 35 43.5 H13 A5 5 0 0 1 8 38.5 V9.5 A5 5 0 0 1 13 4.5 Z"/><path class="ko i" d="M15.5 13 V17 A4 4 0 0 0 23.5 17 V13"/><path class="ko i" d="M19.5 21 V35"/><path class="ko i" d="M31.5 35 V13 C28 15.5 27.5 20 28 25 H31.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="cover"><path d="M13 4.5 H35 A5 5 0 0 1 40 9.5 V38.5 A5 5 0 0 1 35 43.5 H13 A5 5 0 0 1 8 38.5 V9.5 A5 5 0 0 1 13 4.5 Z" fill="#2FB383" stroke="#2FB383"/><path d="M15.5 13 V17 A4 4 0 0 0 23.5 17 V13" fill="none" stroke="#fff"/><path d="M19.5 21 V35" fill="none" stroke="#fff"/><path d="M31.5 35 V13 C28 15.5 27.5 20 28 25 H31.5" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {cover: null},
  motion: [{verb: "open", part: "cover", hinge: [11, 24], mode: "fold", axis: "x", fold: -0.3, hold: 650, material: "paper"}],
};
