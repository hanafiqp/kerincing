// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "ship-simple",
  label: "Ship simple",
  group: "Vehicles",
  story: "Swings",
  color: "#4F7BFF",
  simple: "ship",
  line: `<g data-part="hull"><path class="s" d="M9.5 33 5.5 23.5 24 17.5l18.5 6-4 9.5"/><path d="M12.5 21V10.5h23V21 M24 10.5V5"/></g><path d="M5 41c4.7 0 4.7-3 9.5-3s4.7 3 9.5 3 4.7-3 9.5-3 4.7 3 9.5 3"/>`,
  glyph: `<g data-part="hull"><path class="b" d="M9.5 33 5.5 23.5 24 17.5l18.5 6-4 9.5 Z"/><path class="i" d="M12.5 21V10.5h23V21"/><path class="i" d="M24 10.5V5"/></g><path class="i" d="M5 41c4.7 0 4.7-3 9.5-3s4.7 3 9.5 3 4.7-3 9.5-3 4.7 3 9.5 3"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="hull"><path d="M9.5 33 5.5 23.5 24 17.5l18.5 6-4 9.5 Z" fill="#4F7BFF" stroke="#4F7BFF"/><path d="M12.5 21V10.5h23V21" fill="none" stroke="#4F7BFF"/><path d="M24 10.5V5" fill="none" stroke="#4F7BFF"/></g><path d="M5 41c4.7 0 4.7-3 9.5-3s4.7 3 9.5 3 4.7-3 9.5-3 4.7 3 9.5 3" fill="none" stroke="#4F7BFF"/></g></svg>`,
  parts: {hull: null},
  motion: [{verb: "ring", part: "hull", pivot: [24, 36], amp: 5, cycles: 2, tone: "none", sfx: "ship-horn"}],
};
