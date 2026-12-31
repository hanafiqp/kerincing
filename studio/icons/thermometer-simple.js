// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "thermometer-simple",
  label: "Thermometer simple",
  group: "Weather & nature",
  story: "Mercury climbs up: it is hot",
  color: "#F0464E",
  simple: "thermometer",
  line: `<g data-part="thermo"><path class="s" d="M17 26.3 V11.5 A7 7 0 0 1 31 11.5 V26.3 A10.5 10.5 0 1 1 17 26.3 Z"/><circle class="pt" cx="24" cy="33.7" r="3.6"/><g data-part="mercury"><path d="M24 16.5 V33"/></g></g>`,
  glyph: `<g data-part="thermo"><path class="b" d="M17 26.3 V11.5 A7 7 0 0 1 31 11.5 V26.3 A10.5 10.5 0 1 1 17 26.3 Z"/><g data-part="mercury"><path class="ko i" d="M24 16.5 V33"/></g><circle class="ko pt" cx="24" cy="33.7" r="3.6"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="thermo"><path d="M17 26.3 V11.5 A7 7 0 0 1 31 11.5 V26.3 A10.5 10.5 0 1 1 17 26.3 Z" fill="#F0464E" stroke="#F0464E"/><g data-part="mercury"><path d="M24 16.5 V33" fill="none" stroke="#fff"/></g><circle cx="24" cy="33.7" r="3.6" fill="#fff"/></g></g></svg>`,
  parts: {thermo: null, mercury: "thermo"},
  motion: [{verb: "pour", part: "thermo", pivot: [24, 44], angle: 0, hold: 700, fill: "mercury"}],
};
