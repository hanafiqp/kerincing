// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "hanger-simple",
  label: "Hanger simple",
  group: "Housekeeping",
  story: "Hanger swings, towel sways behind",
  color: "#12B886",
  simple: "hanger",
  line: `<g data-part="hanger"><path class="s" d="M24 21 L42.2 33.4 C44.6 35.2 43.6 39 40.5 39 H7.5 C4.4 39 3.4 35.2 5.8 33.4 Z"/><path d="M18.5 11 A5.5 5.5 0 1 1 24 16.5 V21"/></g>`,
  glyph: `<g data-part="hanger"><path class="b" d="M24 21 L42.2 33.4 C44.6 35.2 43.6 39 40.5 39 H7.5 C4.4 39 3.4 35.2 5.8 33.4 Z"/><path class="i" d="M18.5 11 A5.5 5.5 0 1 1 24 16.5 V21"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="hanger"><path d="M24 21 L42.2 33.4 C44.6 35.2 43.6 39 40.5 39 H7.5 C4.4 39 3.4 35.2 5.8 33.4 Z" fill="#12B886" stroke="#12B886"/><path d="M18.5 11 A5.5 5.5 0 1 1 24 16.5 V21" fill="none" stroke="#12B886"/></g></g></svg>`,
  parts: {hanger: null},
  motion: [{verb: "ring", part: "hanger", pivot: [24, 5], style: "swing", amp: 10, cycles: 3, tone: "none", sfx: "swoosh"}],
};
