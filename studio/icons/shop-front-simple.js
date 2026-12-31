// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "shop-front-simple",
  label: "Shop simple",
  group: "Buildings",
  story: "Sways",
  color: "#FF6B8A",
  simple: "shop-front",
  line: `<g data-part="awning"><path class="s" d="M10 6 H38 L43 17 A6.3 6.3 0 0 1 30.4 17 A6.4 6.4 0 0 1 17.6 17 A6.3 6.3 0 0 1 5 17 Z"/></g><path class="s" d="M9 24 V38 A4 4 0 0 0 13 42 H35 A4 4 0 0 0 39 38 V24"/><path d="M19 42 V32 H29 V42"/>`,
  glyph: `<g data-part="awning"><path class="b" d="M10 6 H38 L43 17 A6.3 6.3 0 0 1 30.4 17 A6.4 6.4 0 0 1 17.6 17 A6.3 6.3 0 0 1 5 17 Z"/></g><path class="gap b" d="M9 24 V38 A4 4 0 0 0 13 42 H35 A4 4 0 0 0 39 38 V24"/><path class="b" d="M9 24 V38 A4 4 0 0 0 13 42 H35 A4 4 0 0 0 39 38 V24"/><path class="ko i" d="M19 42 V32 H29 V42"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="awning"><path d="M10 6 H38 L43 17 A6.3 6.3 0 0 1 30.4 17 A6.4 6.4 0 0 1 17.6 17 A6.3 6.3 0 0 1 5 17 Z" fill="#FF6B8A" stroke="#FF6B8A"/></g><path d="M9 24 V38 A4 4 0 0 0 13 42 H35 A4 4 0 0 0 39 38 V24" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M9 24 V38 A4 4 0 0 0 13 42 H35 A4 4 0 0 0 39 38 V24" fill="#FF6B8A" stroke="#FF6B8A"/><path d="M19 42 V32 H29 V42" fill="none" stroke="#fff"/></g></svg>`,
  parts: {awning: null},
  motion: [{verb: "ring", part: "awning", pivot: [24, 6], style: "swing", amp: 4, cycles: 3, tone: "bell", pitch: 1568}],
};
