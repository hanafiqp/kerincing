// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "beach-umbrella-simple",
  label: "Beach umbrella simple",
  group: "Leisure",
  story: "A gust tips the canopy, it settles",
  color: "#FF6F4F",
  simple: "beach-umbrella",
  line: `<g data-part="canopy"><path class="s" d="M6.04 32.27 C1.46 21.98 6.08 11.87 15.93 7.49 C25.77 3.11 36.37 6.43 40.96 16.73 Z"/><path d="M15.89 27.89 C12.5 20.28 12.6 13.26 15.93 7.49 C22.44 8.88 27.72 13.5 31.11 21.11"/></g><path d="M23.8 24.5 L31.9 43 M6 43 H42.5"/>`,
  glyph: `<g data-part="canopy"><path class="b" d="M6.04 32.27 C1.46 21.98 6.08 11.87 15.93 7.49 C25.77 3.11 36.37 6.43 40.96 16.73 Z"/><path class="ko i" d="M15.89 27.89 C12.5 20.28 12.6 13.26 15.93 7.49 C22.44 8.88 27.72 13.5 31.11 21.11"/></g><path class="i" d="M23.8 24.5 L31.9 43"/><path class="i" d="M6 43 H42.5"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="canopy"><path d="M6.04 32.27 C1.46 21.98 6.08 11.87 15.93 7.49 C25.77 3.11 36.37 6.43 40.96 16.73 Z" fill="#FF6F4F" stroke="#FF6F4F"/><path d="M15.89 27.89 C12.5 20.28 12.6 13.26 15.93 7.49 C22.44 8.88 27.72 13.5 31.11 21.11" fill="none" stroke="#fff"/></g><path d="M23.8 24.5 L31.9 43" fill="none" stroke="#FF6F4F"/><path d="M6 43 H42.5" fill="none" stroke="#FF6F4F"/></g></svg>`,
  parts: {canopy: null},
  motion: [{verb: "open", part: "canopy", hinge: [23.8, 24.5], angle: 9, flop: 0.35, hold: 220, material: "soft"}],
};
