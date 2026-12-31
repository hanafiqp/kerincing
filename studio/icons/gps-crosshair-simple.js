// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "gps-crosshair-simple",
  label: "Locate simple",
  group: "Maps & places",
  story: "Crosshair turns, locks on, beeps",
  color: "#3D8BFF",
  simple: "gps-crosshair",
  line: `<g data-part="ring"><path class="s" d="M36.5 24 A12.5 12.5 0 0 1 24 36.5 A12.5 12.5 0 0 1 11.5 24 A12.5 12.5 0 0 1 24 11.5 A12.5 12.5 0 0 1 36.5 24 Z"/><path d="M24 4.5v7 M24 36.5v7 M4.5 24h7 M36.5 24h7"/></g><g data-part="dot"><circle class="pt" cx="24" cy="24" r="3.2"/></g>`,
  glyph: `<g data-part="ring"><path class="b" d="M36.5 24 A12.5 12.5 0 0 1 24 36.5 A12.5 12.5 0 0 1 11.5 24 A12.5 12.5 0 0 1 24 11.5 A12.5 12.5 0 0 1 36.5 24 Z"/><path class="i" d="M24 4.5v7"/><path class="i" d="M24 36.5v7"/><path class="i" d="M4.5 24h7"/><path class="i" d="M36.5 24h7"/></g><g data-part="dot"><circle class="ko pt" cx="24" cy="24" r="3.2"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="ring"><path d="M36.5 24 A12.5 12.5 0 0 1 24 36.5 A12.5 12.5 0 0 1 11.5 24 A12.5 12.5 0 0 1 24 11.5 A12.5 12.5 0 0 1 36.5 24 Z" fill="#3D8BFF" stroke="#3D8BFF"/><path d="M24 4.5v7" fill="none" stroke="#3D8BFF"/><path d="M24 36.5v7" fill="none" stroke="#3D8BFF"/><path d="M4.5 24h7" fill="none" stroke="#3D8BFF"/><path d="M36.5 24h7" fill="none" stroke="#3D8BFF"/></g><g data-part="dot"><circle cx="24" cy="24" r="3.2" fill="#fff"/></g></g></svg>`,
  parts: {ring: null, dot: null},
  motion: [{verb: "spin", part: "ring", pivot: [24, 24], turns: 0.25, duration: 500, sound: "none"}, {verb: "pop", part: "dot", scale: 1.5, beats: 2, gap: 120, delay: 450, tone: "none", sfx: "beep"}],
};
