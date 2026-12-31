// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "dining-table-simple",
  label: "Dining table simple",
  group: "Home & furniture",
  story: "Chairs scrape back, then tuck in",
  color: "#4FB96B",
  simple: "dining-table",
  line: `<path class="liq" d="M14 12.5 H34 M24 12.5 V41 M19.5 41 H28.5"/><g data-part="chairL"><path class="liq" d="M5 8 V41 M5 27 H12.5 V41"/></g><g data-part="chairR"><path class="liq" d="M43 8 V41 M43 27 H35.5 V41"/></g>`,
  glyph: `<path class="i o" d="M14 12.5 H34"/><path class="i o" d="M24 12.5 V41"/><path class="i o" d="M19.5 41 H28.5"/><g data-part="chairL"><path class="i o" d="M5 8 V41"/><path class="i o" d="M5 27 H12.5 V41"/></g><g data-part="chairR"><path class="i o" d="M43 8 V41"/><path class="i o" d="M43 27 H35.5 V41"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 12.5 H34" fill="none" stroke="#4FB96B" stroke-width="4.8"/><path d="M24 12.5 V41" fill="none" stroke="#4FB96B" stroke-width="4.8"/><path d="M19.5 41 H28.5" fill="none" stroke="#4FB96B" stroke-width="4.8"/><g data-part="chairL"><path d="M5 8 V41" fill="none" stroke="#4FB96B" stroke-width="4.8"/><path d="M5 27 H12.5 V41" fill="none" stroke="#4FB96B" stroke-width="4.8"/></g><g data-part="chairR"><path d="M43 8 V41" fill="none" stroke="#4FB96B" stroke-width="4.8"/><path d="M43 27 H35.5 V41" fill="none" stroke="#4FB96B" stroke-width="4.8"/></g></g></svg>`,
  parts: {chairL: null, chairR: null},
  motion: [{verb: "slide", part: "chairL", by: [-2.2, 0], hold: 380, material: "drawer"}, {verb: "slide", part: "chairR", by: [2.2, 0], hold: 380, material: "none", delay: 90}],
};
