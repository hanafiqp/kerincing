// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "filter-funnel-simple",
  label: "Filter simple",
  group: "Interface",
  story: "Funnel shakes, a trickle drips out",
  color: "#B565F2",
  simple: "filter-funnel",
  line: `<g data-part="funnel"><g data-part="body"><path class="s" d="M5.5 8 H42.5 L28.5 25 V41 L19.5 36 V25 Z"/></g></g>`,
  glyph: `<g data-part="funnel"><g data-part="body"><path class="b" d="M5.5 8 H42.5 L28.5 25 V41 L19.5 36 V25 Z"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="funnel"><g data-part="body"><path d="M5.5 8 H42.5 L28.5 25 V41 L19.5 36 V25 Z" fill="#B565F2" stroke="#B565F2"/></g></g></g></svg>`,
  parts: {funnel: null, body: "funnel"},
  motion: [{verb: "ring", part: "funnel", pivot: [24, 37], style: "rattle", amp: 4, tone: "none"}, {verb: "pour", part: "body", pivot: [24, 37], angle: 0, hold: 520, delay: 200}],
};
