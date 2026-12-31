// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "video-off-simple",
  label: "Video off simple",
  group: "Media controls",
  story: "Camera shuts, line strikes it out",
  color: "#6366F1",
  accent: "#FF5263",
  body: "plastic",
  size: 0.9,
  simple: "video-off",
  line: `<g data-part="body"><path class="s" d="M26.99 36.98 L9.25 36.99 L8.52 36.9 L7.59 36.62 L6.72 36.16 L5.96 35.54 L5.34 34.78 L4.98 34.14 L4.65 33.21 L4.51 32.25 L4.5 16 L4.52 15.51 L4.65 14.79"/><path d="M21 11 L26.5 11 L27.23 11.05 L28.18 11.29 L28.86 11.59 L29.48 11.98 L30.04 12.46 L30.52 13.02 L30.91 13.64 L31.21 14.32 L31.45 15.27 L31.5 16 L31.5 21.5"/></g><g data-part="lens"><path d="M31.5 21 L43.5 14 L43.5 33.5"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="body"><path class="b" d="M9.5 11 H26.5 A5 5 0 0 1 31.5 16 V32 A5 5 0 0 1 26.5 37 H9.5 A5 5 0 0 1 4.5 32 V16 A5 5 0 0 1 9.5 11 Z"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="lens"><path class="i" d="M31.5 21 L43.5 14 V34 L31.5 27"/></g><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="body"><path d="M9.5 11 H26.5 A5 5 0 0 1 31.5 16 V32 A5 5 0 0 1 26.5 37 H9.5 A5 5 0 0 1 4.5 32 V16 A5 5 0 0 1 9.5 11 Z" fill="#6366F1" stroke="#6366F1"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="lens"><path d="M31.5 21 L43.5 14 V34 L31.5 27" fill="none" stroke="#6366F1"/></g><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {body: null, lens: null, mark: null},
  motion: [{verb: "slide", part: "lens", by: [1.5, 0], hold: 80, material: "switch"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
