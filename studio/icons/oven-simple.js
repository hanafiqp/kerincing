// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "oven-simple",
  label: "Oven simple",
  group: "Food & drink",
  story: "Knob clicks round, oven glows hot",
  color: "#7F97D8",
  simple: "oven",
  line: `<path class="s" d="M11 4.5 H37 A5 5 0 0 1 42 9.5 V38.5 A5 5 0 0 1 37 43.5 H11 A5 5 0 0 1 6 38.5 V9.5 A5 5 0 0 1 11 4.5 Z"/><g data-part="heat"><path class="s lt" d="M17.5 25.5 H30.5 A3 3 0 0 1 33.5 28.5 V32.5 A3 3 0 0 1 30.5 35.5 H17.5 A3 3 0 0 1 14.5 32.5 V28.5 A3 3 0 0 1 17.5 25.5 Z"/></g><path d="M6 17.5 H42"/><circle class="pt" cx="33.5" cy="11" r="2.4"/><g data-part="knob"><circle class="pt" cx="14.5" cy="11" r="2.4"/></g>`,
  glyph: `<path class="b" d="M11 4.5 H37 A5 5 0 0 1 42 9.5 V38.5 A5 5 0 0 1 37 43.5 H11 A5 5 0 0 1 6 38.5 V9.5 A5 5 0 0 1 11 4.5 Z"/><g data-part="knob"><circle class="ko pt" cx="14.5" cy="11" r="2.4"/></g><g data-part="heat"><path class="ko i" d="M17.5 25.5 H30.5 A3 3 0 0 1 33.5 28.5 V32.5 A3 3 0 0 1 30.5 35.5 H17.5 A3 3 0 0 1 14.5 32.5 V28.5 A3 3 0 0 1 17.5 25.5 Z"/></g><path class="ko i" d="M6 17.5 H42"/><circle class="ko pt" cx="33.5" cy="11" r="2.4"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4.5 H37 A5 5 0 0 1 42 9.5 V38.5 A5 5 0 0 1 37 43.5 H11 A5 5 0 0 1 6 38.5 V9.5 A5 5 0 0 1 11 4.5 Z" fill="#7F97D8" stroke="#7F97D8"/><g data-part="knob"><circle cx="14.5" cy="11" r="2.4" fill="#fff"/></g><g data-part="heat"><path d="M17.5 25.5 H30.5 A3 3 0 0 1 33.5 28.5 V32.5 A3 3 0 0 1 30.5 35.5 H17.5 A3 3 0 0 1 14.5 32.5 V28.5 A3 3 0 0 1 17.5 25.5 Z" fill="none" stroke="#fff"/></g><path d="M6 17.5 H42" fill="none" stroke="#fff"/><circle cx="33.5" cy="11" r="2.4" fill="#fff"/></g></svg>`,
  parts: {heat: null, knob: null},
  motion: [{verb: "spin", part: "knob", pivot: [14, 11.5], style: "tick", step: 50, steps: 2}, {verb: "light", glow: "heat", hold: 800, tone: "hum", delay: 560}],
};
