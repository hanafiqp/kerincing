// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bulb-simple",
  label: "Bulb simple",
  group: "Basic tools",
  story: "Swings and lights an idea",
  color: "#FFB81C",
  body: "glass",
  size: 0.5,
  simple: "bulb",
  line: `<g data-part="bulb"><path class="s" d="M17.5 33.5 C17.5 27.5 10.5 26 10.5 18 A13.5 13.5 0 0 1 37.5 18 C37.5 26 30.5 27.5 30.5 33.5 Z"/><path d="M20 42.5 H28"/></g>`,
  glyph: `<g data-part="bulb"><path class="b" d="M17.5 33.5 C17.5 27.5 10.5 26 10.5 18 A13.5 13.5 0 0 1 37.5 18 C37.5 26 30.5 27.5 30.5 33.5 Z"/><path class="i" d="M20 42.5 H28"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="bulb"><path d="M17.5 33.5 C17.5 27.5 10.5 26 10.5 18 A13.5 13.5 0 0 1 37.5 18 C37.5 26 30.5 27.5 30.5 33.5 Z" fill="#FFB81C" stroke="#FFB81C"/><path d="M20 42.5 H28" fill="none" stroke="#FFB81C"/></g></g></svg>`,
  parts: {bulb: null},
  motion: [{verb: "ring", part: "bulb", pivot: [24, 44], amp: 8, cycles: 1, tone: "none", sfx: "glow"}],
};
