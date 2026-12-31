// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "pause-simple",
  label: "Pause simple",
  group: "Media controls",
  story: "Bars squash and freeze, then release",
  color: "#FFB020",
  simple: "pause",
  line: `<g data-part="bars"><g data-part="left"><path class="s" d="M12 7 H16.5 A3 3 0 0 1 19.5 10 V38 A3 3 0 0 1 16.5 41 H12 A3 3 0 0 1 9 38 V10 A3 3 0 0 1 12 7 Z"/></g><g data-part="right"><path class="s" d="M31.5 7 H36 A3 3 0 0 1 39 10 V38 A3 3 0 0 1 36 41 H31.5 A3 3 0 0 1 28.5 38 V10 A3 3 0 0 1 31.5 7 Z"/></g></g>`,
  glyph: `<g data-part="bars"><g data-part="left"><path class="b" d="M12 7 H16.5 A3 3 0 0 1 19.5 10 V38 A3 3 0 0 1 16.5 41 H12 A3 3 0 0 1 9 38 V10 A3 3 0 0 1 12 7 Z"/></g><g data-part="right"><path class="b" d="M31.5 7 H36 A3 3 0 0 1 39 10 V38 A3 3 0 0 1 36 41 H31.5 A3 3 0 0 1 28.5 38 V10 A3 3 0 0 1 31.5 7 Z"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="bars"><g data-part="left"><path d="M12 7 H16.5 A3 3 0 0 1 19.5 10 V38 A3 3 0 0 1 16.5 41 H12 A3 3 0 0 1 9 38 V10 A3 3 0 0 1 12 7 Z" fill="#FFB020" stroke="#FFB020"/></g><g data-part="right"><path d="M31.5 7 H36 A3 3 0 0 1 39 10 V38 A3 3 0 0 1 36 41 H31.5 A3 3 0 0 1 28.5 38 V10 A3 3 0 0 1 31.5 7 Z" fill="#FFB020" stroke="#FFB020"/></g></g></g></svg>`,
  parts: {bars: null, left: "bars", right: "bars"},
  motion: [{verb: "press", sfx: "pause", part: "bars", depth: 2, hold: 420, squash: ["left", "right"]}],
};
