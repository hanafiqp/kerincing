// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "life-vest-simple",
  label: "Life vest simple",
  group: "Airport",
  story: "Tab is pulled, vest puffs up",
  color: "#FFB020",
  simple: "life-vest",
  line: `<g data-part="vest"><path class="s" d="M8.5 5 H16.5 V12.5 L24 20 L31.5 12.5 V5 H39.5 V17 L42.5 22 V43 H5.5 V22 L8.5 17 Z"/><path d="M24 20 V43"/><g data-part="tab"><path d="M5.5 32 H42.5"/></g></g>`,
  glyph: `<g data-part="vest"><path class="b" d="M8.5 5 H16.5 V12.5 L24 20 L31.5 12.5 V5 H39.5 V17 L42.5 22 V43 H5.5 V22 L8.5 17 Z"/><g data-part="tab"><path class="ko i" d="M5.5 32 H42.5"/></g><path class="ko i" d="M24 20 V43"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="vest"><path d="M8.5 5 H16.5 V12.5 L24 20 L31.5 12.5 V5 H39.5 V17 L42.5 22 V43 H5.5 V22 L8.5 17 Z" fill="#FFB020" stroke="#FFB020"/><g data-part="tab"><path d="M5.5 32 H42.5" fill="none" stroke="#fff"/></g><path d="M24 20 V43" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {vest: null, tab: "vest"},
  motion: [{verb: "slide", part: "tab", by: [0, 2.5], hold: 200, material: "switch"}, {verb: "pop", sfx: "steam", part: "vest", scale: 1.1, delay: 180}],
};
