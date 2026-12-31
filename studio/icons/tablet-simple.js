// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "tablet-simple",
  label: "Tablet simple",
  group: "Devices",
  story: "Gets pressed, then lights up",
  color: "#14B8A6",
  accent: "#FFC940",
  simple: "tablet",
  line: `<g data-part="app1"><path class="s" d="M12 4.5 H36 A5 5 0 0 1 41 9.5 V38.5 A5 5 0 0 1 36 43.5 H12 A5 5 0 0 1 7 38.5 V9.5 A5 5 0 0 1 12 4.5 Z"/><g data-part="app2"><path d="M21 35.5 H27"/></g></g>`,
  glyph: `<g data-part="app1"><path class="b" d="M12 4.5 H36 A5 5 0 0 1 41 9.5 V38.5 A5 5 0 0 1 36 43.5 H12 A5 5 0 0 1 7 38.5 V9.5 A5 5 0 0 1 12 4.5 Z"/><g data-part="app2"><path class="ko i" d="M21 35.5 H27"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="app1"><path d="M12 4.5 H36 A5 5 0 0 1 41 9.5 V38.5 A5 5 0 0 1 36 43.5 H12 A5 5 0 0 1 7 38.5 V9.5 A5 5 0 0 1 12 4.5 Z" fill="#14B8A6" stroke="#14B8A6"/><g data-part="app2"><path d="M21 35.5 H27" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {app1: null, app2: "app1"},
  motion: [{verb: "press", part: "app1", depth: 2, sfx: "boot"}, {verb: "light", glow: "app2", blink: 2, hold: 300, tone: "none", delay: 120}],
};
