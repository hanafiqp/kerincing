// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "ferry-simple",
  label: "Ferry simple",
  group: "Vehicles",
  story: "Swings",
  color: "#F45B69",
  simple: "ferry",
  line: `<g data-part="ship"><path class="s" d="M4.5 23 H43.5 L39.5 34.5 H8.5 Z"/><path d="M8.5 23 V13 H32 L35.5 23 M13 13 V6 H20 V13"/></g><path d="M4.5 43 C8 43 8 41 11 41 C14 41 14 43 17.5 43 C21 43 21 41 24 41 C27 41 27 43 30.5 43 C34 43 34 41 37 41 C40 41 40 43 43.5 43"/>`,
  glyph: `<g data-part="ship"><path class="b" d="M4.5 23 H43.5 L39.5 34.5 H8.5 Z"/><path class="i" d="M8.5 23 V13 H32 L35.5 23"/><path class="i" d="M13 13 V6 H20 V13"/></g><path class="i" d="M4.5 43 C8 43 8 41 11 41 C14 41 14 43 17.5 43 C21 43 21 41 24 41 C27 41 27 43 30.5 43 C34 43 34 41 37 41 C40 41 40 43 43.5 43"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="ship"><path d="M4.5 23 H43.5 L39.5 34.5 H8.5 Z" fill="#F45B69" stroke="#F45B69"/><path d="M8.5 23 V13 H32 L35.5 23" fill="none" stroke="#F45B69"/><path d="M13 13 V6 H20 V13" fill="none" stroke="#F45B69"/></g><path d="M4.5 43 C8 43 8 41 11 41 C14 41 14 43 17.5 43 C21 43 21 41 24 41 C27 41 27 43 30.5 43 C34 43 34 41 37 41 C40 41 40 43 43.5 43" fill="none" stroke="#F45B69"/></g></svg>`,
  parts: {ship: null},
  motion: [{verb: "ring", part: "ship", pivot: [24, 34], amp: 4, cycles: 2, tone: "none", sfx: "ship-horn"}],
};
