// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "cloud-fog-simple",
  label: "Cloud fog simple",
  group: "Weather",
  story: "Fog rolls in",
  color: "#8FA6C6",
  accent: "#5F7BA6",
  body: "cloth",
  size: 1.2,
  simple: "cloud-fog",
  line: `<g data-part="cloud"><path class="s" d="M15 28.5a8.5 8.5 0 0 1-1-16.9 11 11 0 0 1 21-1.2 9.3 9.3 0 0 1-1.8 18.1Z"/></g><g data-part="low"><path d="M11 36.5h26 M17 43.5h14"/></g>`,
  glyph: `<g data-part="cloud"><path class="b" d="M15 28.5a8.5 8.5 0 0 1-1-16.9 11 11 0 0 1 21-1.2 9.3 9.3 0 0 1-1.8 18.1Z"/></g><g data-part="low"><path class="i" d="M11 36.5h26"/><path class="i" d="M17 43.5h14"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="cloud"><path d="M15 28.5a8.5 8.5 0 0 1-1-16.9 11 11 0 0 1 21-1.2 9.3 9.3 0 0 1-1.8 18.1Z" fill="#8FA6C6" stroke="#8FA6C6"/></g><g data-part="low"><path d="M11 36.5h26" fill="none" stroke="#8FA6C6"/><path d="M17 43.5h14" fill="none" stroke="#8FA6C6"/></g></g></svg>`,
  parts: {cloud: null, low: null},
  motion: [{verb: "slide", part: "cloud", by: [2.4, 0], hold: 180, sfx: "wind"}, {verb: "slide", part: "low", by: [-3, 0], hold: 200, sfx: "none"}],
};
